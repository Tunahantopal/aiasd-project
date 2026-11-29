import os
from contextlib import contextmanager
from datetime import date

from fastapi import HTTPException


def enabled():
    return os.getenv("SKILLMIRROR_USE_DATABASE") == "1"


@contextmanager
def connection():
    import psycopg
    from psycopg.rows import dict_row

    try:
        with psycopg.connect(
            os.environ["DATABASE_URL"],
            sslmode="require",
            connect_timeout=10,
            row_factory=dict_row,
        ) as conn:
            yield conn
    except psycopg.Error as exc:
        raise HTTPException(
            status_code=503,
            detail="Database is unavailable.",
        ) from exc


def create_session(owner, name, filename, media_type, content):
    with connection() as conn:
        row = conn.execute(
            """
            INSERT INTO skillmirror.sessions
            (owner, name, media_filename, media_type, media_bytes)
            VALUES (%s, %s, %s, %s, %s)
            RETURNING id
            """,
            (owner, name, filename, media_type, content),
        ).fetchone()

        return row["id"]


def get_session(session_id):
    with connection() as conn:
        return conn.execute(
            """
            SELECT * FROM skillmirror.sessions
            WHERE id = %s
            """,
            (session_id,),
        ).fetchone()


def save_transcript(session_id, owner, transcript):
    with connection() as conn:
        conn.execute(
            """
            UPDATE skillmirror.sessions
            SET transcript = %s
            WHERE id = %s AND owner = %s
            """,
            (transcript, session_id, owner),
        )


def create_checklist(owner, transcript, items):
    with connection() as conn:
        row = conn.execute(
            """
            INSERT INTO skillmirror.checklists
            (owner, transcript)
            VALUES (%s, %s)
            RETURNING id
            """,
            (owner, transcript),
        ).fetchone()

        checklist_id = row["id"]

        for item in items:
            conn.execute(
                """
                INSERT INTO skillmirror.checklist_items
                (checklist_id, number, text, completed)
                VALUES (%s, %s, %s, %s)
                """,
                (
                    checklist_id,
                    item["number"],
                    item["text"],
                    item["completed"],
                ),
            )

        return checklist_id


def update_item(checklist_id, number, owner, completed):
    with connection() as conn:
        checklist = conn.execute(
            """
            SELECT owner FROM skillmirror.checklists
            WHERE id = %s
            """,
            (checklist_id,),
        ).fetchone()

        if checklist is None:
            raise HTTPException(404, "Checklist not found.")

        if checklist["owner"] != owner:
            raise HTTPException(403, "Access denied.")

        item = conn.execute(
            """
            UPDATE skillmirror.checklist_items
            SET completed = %s
            WHERE checklist_id = %s AND number = %s
            RETURNING number, text, completed
            """,
            (completed, checklist_id, number),
        ).fetchone()

        if item is None:
            raise HTTPException(404, "Item not found.")

        return item


def save_report(answer):
    with connection() as conn:
        conn.execute(
            """
            INSERT INTO skillmirror.chat_reports (answer)
            VALUES (%s)
            """,
            (answer,),
        )


def reserve_chat_message(owner, usage_date, limit):
    with connection() as conn:
        row = conn.execute(
            """
            INSERT INTO skillmirror.chat_usage
            (owner, usage_date, count)
            VALUES (%s, %s, 1)
            ON CONFLICT (owner, usage_date)
            DO UPDATE SET count =
                skillmirror.chat_usage.count + 1
            WHERE skillmirror.chat_usage.count < %s
            RETURNING count
            """,
            (owner, usage_date, limit),
        ).fetchone()

        return row is not None


def release_chat_message(owner, usage_date):
    with connection() as conn:
        conn.execute(
            """
            UPDATE skillmirror.chat_usage
            SET count = GREATEST(count - 1, 0)
            WHERE owner = %s AND usage_date = %s
            """,
            (owner, usage_date),
        )