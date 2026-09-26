# Week 1 — LLM Exploration Notes

**Student:** Hilmi Tunahan Topal
**Date:** 26.09.2026

## The two assistants I used

I used ChatGPT through chatgpt.com and Cursor Agent Chat inside the Cursor editor. I spent around 15–20 minutes with ChatGPT while working on the Week 1 setup and Python tasks. I used Cursor for around 10 minutes to ask questions about transformers, attention, and language models.

I noticed that both assistants could explain the same subject very differently depending on how detailed my prompt was. When I gave information about my level and what kind of explanation I wanted, the answers became much more useful.

---

## What a transformer is

Transformer is a type of neural network. It works with tokens and looks at the relationships between them. It is generally used in modern language models.

## What problem attention solves

Words that are far apart can still be related, and attention helps solve this problem. Attention lets the model decide which tokens are related to each other and which ones are more important in the current context.

## How the next token is generated

Input text comes in, and then it is divided into tokens. The transformer processes the previous tokens and gives probabilities for possible next tokens. After that, one of the tokens is selected, and the whole process is repeated.

---

## ⚓ Where one of them was vague, wrong, or better than I expected

ChatGPT's answer:

```text

"Here, the best approach is to keep the skeleton provided by the instructor and fill in the TODOs."

```

One thing that was better than I expected was how ChatGPT could use the actual output of my course checker instead of only giving me a general Python example.

After I showed my original hello.py, ChatGPT did not replace the entire structure of the file. It kept the main() function and the code given by the course, then showed me where the TODO sections could be completed.

I expected a more generic answer, but using the actual checker output made the solution easier to understand. I could also verify the answer myself by running the checker again. After the change, all four requirements passed.

This was useful because I was not forced to trust the model only because its answer looked correct. I had another tool that could test the result.

## ⚓ Tokens, counted on my own hello.py

I estimate that my hello.py file contains around 120–170 tokens, including the comments and instructions at the beginning.

Tokens are not the same as words. Programming code contains punctuation, variable names, brackets, quotes, operators, and other symbols.

For example, one of my lines is:

```python
print(f"{name} is learning {topic}.")

```
This looks like a short sentence to a human, but a tokenizer can divide the f-string, braces, variable names, punctuation, and text into different tokens.

## ⚓ What I still do not understand

I understand the general purpose of attention, but I still do not fully understand how the model calculates attention mathematically.

I know that concepts called queries, keys, and values are used, and that the model creates attention scores between tokens. However, I do not yet understand exactly how these vectors are produced and how the scores change while the model is being trained.

Another thing I want to understand better is how the information learned during training is stored in billions of model parameters. I understand the high-level explanation of next-token prediction, but the connection between training, weights, attention, and the final probability distribution is still not completely clear to me.

## The same question asked twice
Prompt:
What is a transformer in AI?

Cursor's Answer:

A transformer is a neural network that reads a whole sequence at once, such as a sentence, and decides which parts matter to each other.

It does that with attention. For each word, the model scores every other word by relevance, then mixes in more information from the words that score higher. In “the cat sat because it was tired,” attention is what links it to cat.

Each layer repeats this across the sequence, then updates every word’s meaning. After many layers, the model has enough context to translate, answer a question, or predict the next word. Most modern language models are transformers.

Prompt:
I am a third-year Software Engineering student and I am learning transformers for my AI-Assisted Software Development course. I understand basic programming but I am still new to the internal architecture of language models.

Explain what a transformer is in simple language. Connect it to attention and next-token prediction, use one simple example, and keep the explanation under 150 words.

Cursor's answer:

A transformer is a neural network that reads all the text so far and predicts the next token, usually the next word.

It uses attention to decide what matters. Each word gets a score against every other word, and higher scores mean more of that word’s meaning is mixed in. Take “The cat sat on the mat because it was.” Attention links it to cat, not mat. Using that context, the model predicts the next token, such as “tired.”

It then adds that word and repeats the process, one token at a time. Most chat models are transformers trained for this next-token prediction

The second answer was more useful because I gave the model information about my background, what I wanted to learn, and how detailed the answer should be. The vague prompt produced a more general explanation, while the second prompt gave an answer that was easier for me to understand.

## One thing a model got wrong

Question: 

How many days does it take for tomato and pepper seedlings to grow from seed in nurseries in the Mediterranean region?

ChatGPT's Answer:

In the Mediterranean region, under controlled nursery conditions, the approximate time from seed sowing to transplant-ready seedlings is:

Tomato: about 35–45 days. Under normal nursery conditions, good-quality tomato seedlings are often ready in around 40–45 days.
Pepper: generally slower, usually around 55–75 days. Pepper seeds typically germinate in about 10–15 days under suitable temperatures, but development takes longer if temperatures are low.
For example, if seeds are sown on October 1, in a controlled nursery in the Mediterranean region:

Tomato seedlings may be ready around mid-November.
Pepper seedlings may be ready from late November to mid-December.
The actual timing depends heavily on day and night temperatures, tray cell size, variety, light levels, fertilization, and the target seedling size. In an unheated nursery during winter, these periods can be noticeably longer.

Cursor's Answer:

In nurseries in the Mediterranean region, the time from sowing the seed to obtaining a transplant-ready seedling varies depending on the season. According to seedling producers in Antalya, the typical production times are as follows:

**Tomato**

- Summer (May–October): 30–35 days
- Spring (March–April): 35–40 days
- Winter (November–February): 40–45 days

**Pepper**

- Mid-summer (July–August): 30–35 days
- Late spring and autumn (May–June, September–October): 35–40 days
- Early spring (March–April): 40–45 days
- Winter (November–February): 45–55 days

Germination is included in these periods. Tomato seeds usually emerge in about **6–10 days**, while pepper seeds take around **10–12 days**.

Pepper seedlings develop more slowly than tomato seedlings. During winter, the lower light levels extend the production period for both crops. For grafted seedlings, additional time should also be allowed for the graft union to heal.

My observation:

From the nursery production times that I know, tomato seedlings are usually ready in around 27–28 days and pepper seedlings in around 34 days under suitable Mediterranean nursery conditions.

Because of this, ChatGPT's answer was too high, especially for pepper. Estimating 55–75 days for pepper is much longer than the production time I am familiar with.

Cursor's answer was closer to the actual production times because its summer estimates were around 30–35 days. It was still not exactly the same as the values I know, especially for tomato, but it was much closer than ChatGPT's estimate.

This example showed me that an AI can give a confident and detailed answer even when its numerical estimate does not match real production experience. It is important to verify specific numbers with real-world knowledge or reliable sources.