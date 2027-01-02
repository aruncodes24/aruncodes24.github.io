---
title: "Build an AI Assistant That Remembers Conversations with Ollama"
date: 2026-12-30 12:00:00 +0530
categories: [AI, Python]
tags: [ollama, python, qwen, local-ai, ai-assistant, conversation-memory]
description: "Learn how to add conversation memory to a Python AI assistant using Ollama. Store chat history in a Python list and enable contextual follow-up questions."
author: arun
author_profile: true
toc: true
header:
  teaser: /assets/images/posts/2026-12-30-build-ai-assistant-with-conversation-memory/featured_image.webp
---

![Build an AI Assistant That Remembers Conversations with Ollama](/assets/images/posts/2026-12-30-build-ai-assistant-with-conversation-memory/featured_image.webp){: .post-featured-image}

In my <a href="/ai/python/2026/12/29/build-your-first-conversation-ai-assistant.html" target="_blank" rel="noopener noreferrer">previous post</a>, I built a simple AI assistant using Python and Ollama. It could answer questions, but there was one problem: it couldn't remember what we discussed earlier.

For example, if I told it my name and then asked for my name, it didn't know the answer. Every question was treated as a new conversation.

In this post, I'll fix that by adding conversation history to the Python application.

## Why couldn't the assistant remember?

The issue was not that the AI model had forgotten something. The problem was in the way our Python program was sending messages to the model.

In the previous version, we sent only the latest question:

```python
messages = [
    {
        "role": "user",
        "content": "What is Artificial Intelligence?"
    }
]
```

The model answered, and that request was finished.

When we asked another question, such as:

```python
messages = [
    {
        "role": "user",
        "content": "Explain it in simple words?"
    }
]
```

we sent only the new question. The previous question was not included, so the model had no context to understand what "it" referred to.

This is how our earlier assistant worked: every request was independent of the previous one.

## How do chat applications keep the conversation going?

You might have noticed that ChatGPT, Gemini and other chat applications can respond based on earlier messages in the same conversation.

The basic idea is that the application sends the conversation history along with the latest question. The model receives the earlier questions and answers, so it has the context needed to respond.

We can do the same thing in our small Python application.

Instead of sending only the latest question, we'll send the messages in order:

1. First question
2. First answer
3. Second question
4. Second answer
5. Third question

And so on.

For this example, we'll keep the conversation in a Python list named `messages`. Every time the user asks something, we'll add that message to the list. After the model responds, we'll add its answer too.

## What we'll build

By the end of this tutorial, our assistant will:

- Keep the conversation history while the program is running.
- Send previous messages along with every new question.
- Use earlier messages to answer follow-up questions.
- Display the conversation history so we can see what is being stored.

One thing to keep in mind: this example stores the history in a Python list in memory. It will remember the conversation while the program is running, but the history will be lost when we quit and start the program again. We'll look at persistent storage in a future improvement.

## Before we start

Make sure you already have the following installed:

- Python
- Ollama
- The `qwen3:4b` model

If you haven't set these up yet, follow my previous tutorial: <a href="/ai/python/2026/12/29/build-your-first-conversation-ai-assistant.html" target="_blank" rel="noopener noreferrer">Build Your First Conversation AI Assistant with Ollama</a>.

## 1. Create a project folder

Create a folder for this project. I'll call it `ai_assistant_with_conversation_memory`.

```bash
mkdir ai_assistant_with_conversation_memory
cd ai_assistant_with_conversation_memory
```

Open this folder in VS Code. You can use the integrated terminal for the remaining steps.

## 2. Create and activate a virtual environment

Create a virtual environment:

```bash
python3 -m venv .venv
```

Activate it on macOS or Linux:

```bash
source .venv/bin/activate
```

On Windows:

```powershell
.venv\Scripts\activate
```

Once it is activated, you should see `(.venv)` at the beginning of your terminal prompt.

## 3. Install the required packages

Install the two Python packages:

```bash
pip install openai python-dotenv
```

We use:

- `openai` for the chat-completion client. Ollama provides an OpenAI-compatible API.
- `python-dotenv` to load our configuration from a `.env` file.

## 4. Create the `.env` file

Create a file named `.env` in the project folder and add these values:

```env
BASE_URL=http://localhost:11434/v1
API_KEY=ollama
MODEL=qwen3:4b
```

The base URL points to the local Ollama API. The model name should match the model installed on your machine. The API key value here is a placeholder for the local Ollama connection.

Also create a `.gitignore` file so that the virtual environment and local configuration are not committed to Git:

```gitignore
.venv/
.env
__pycache__/
```

## 5. Create `assistant.py`

Now create a file named `assistant.py` and add the following code:

```python
from openai import OpenAI
from dotenv import load_dotenv
import os

# Load configuration
load_dotenv()

# Create AI client
client = OpenAI(
    base_url=os.getenv("BASE_URL"),
    api_key=os.getenv("API_KEY")
)

print("=" * 40)
print("      My AI Assistant")
print("=" * 40)

messages = []

while True:
    user_input = input("\nYou : ")

    if user_input.lower() == "quit":
        print("\nAI  : Goodbye! Have a great day.")
        break

    # Save the user's message
    messages.append(
        {
            "role": "user",
            "content": user_input
        }
    )

    response = client.chat.completions.create(
        model=os.getenv("MODEL"),
        messages=messages
    )

    ai_reply = response.choices[0].message.content

    print("\nAI :", ai_reply)

    # Save the AI's reply
    messages.append(
        {
            "role": "assistant",
            "content": ai_reply
        }
    )
```

## 6. Understand what changed

Most of the code is the same as our previous assistant. The important change is this line:

```python
messages = []
```

This creates an empty Python list. We'll use it to store both the user's messages and the assistant's replies.

### Save the user's message

When the user enters a question, we add it to the list:

```python
messages.append(
    {
        "role": "user",
        "content": user_input
    }
)
```

The `role` tells the model who sent the message. Here, the role is `user`.

### Send the complete history

Next, we send the entire list to Ollama:

```python
response = client.chat.completions.create(
    model=os.getenv("MODEL"),
    messages=messages
)
```

This is the main difference from our earlier version. We are no longer sending only the latest question. We are sending everything stored in `messages`.

### Save the assistant's reply

After getting the response, we save it in the same list:

```python
ai_reply = response.choices[0].message.content

messages.append(
    {
        "role": "assistant",
        "content": ai_reply
    }
)
```

Now the list contains both sides of the conversation. The next request will include these messages as context.

## 7. Run the assistant

Make sure Ollama is running, activate your virtual environment, and run:

```bash
python assistant.py
```

The assistant should start and wait for your message.

![Conversation memory assistant running in the terminal](/assets/images/posts/2026-12-30-build-ai-assistant-with-conversation-memory/assistant-start.webp)

## 8. Give the assistant some information

First, I told the assistant my name:

```text
You : My name is Arun
```

It replied with a greeting.

![Telling the assistant my name](/assets/images/posts/2026-12-30-build-ai-assistant-with-conversation-memory/assistant-name.webp)

Next, I told it that I'm a software engineer.

![Telling the assistant my profession](/assets/images/posts/2026-12-30-build-ai-assistant-with-conversation-memory/assistant-profession.webp)

## 9. Check whether it remembers

Now comes the interesting part. I asked:

```text
You : What is my name?
```

This time, the assistant was able to answer correctly because the earlier message was included in the request.

![The assistant remembers the name from an earlier message](/assets/images/posts/2026-12-30-build-ai-assistant-with-conversation-memory/assistant-remembers.webp)

That's exactly what we wanted. Our assistant can now use information shared earlier in the same session.

## 10. Display the conversation history

We can also print the contents of the `messages` list to understand what is happening behind the scenes.

Add this code after saving the assistant's reply:

```python
print("\n========== Conversation History ==========")

for message in messages:
    print(f"{message['role'].title()} : {message['content']}")

print("==========================================")
```

Now, every time the assistant responds, the program prints the conversation history stored in the list.

Quit the previous session by typing ``quit``.

![Assistant response and conversation history after the first message](/assets/images/posts/2026-12-30-build-ai-assistant-with-conversation-memory/history-first-message.webp)

Then, I started the program again and told it:

```text
You : I am Arun
```

Then I asked:

```text
You : What's my name?
```

The assistant answered using the earlier message. We can also see both messages and both replies in the conversation history.

![Full conversation history after the follow-up question](/assets/images/posts/2026-12-30-build-ai-assistant-with-conversation-memory/history-follow-up.webp)

## How does the conversation history grow?

Each message is added to the same list. For example, after two questions and two answers, the list looks like this:

```python
messages = [
    {"role": "user", "content": "I am Arun"},
    {"role": "assistant", "content": "Hello Arun!"},
    {"role": "user", "content": "What's my name?"},
    {"role": "assistant", "content": "You told me your name is Arun!"}
]
```

The actual assistant responses will, of course, depend on the model.

There are two important things to remember:

- The Python application stores the conversation history.
- The model uses the messages we send with each request to understand the context.

So the memory in this example is not being permanently created inside the AI model. Our application is keeping the messages and sending them again whenever we ask a new question.

Also, this list exists only while the Python program is running. If we close the program, the list is cleared. To keep conversations between separate runs, we would need to save the messages somewhere, such as a JSON file or database.

For now, let's put everything together. Below is the complete `assistant.py` file, including the conversation history and the code to display it.

```python
from openai import OpenAI
from dotenv import load_dotenv
import os

# Load configuration
load_dotenv()

# Create AI client
client = OpenAI(
    base_url=os.getenv("BASE_URL"),
    api_key=os.getenv("API_KEY")
)

print("=" * 40)
print("      My AI Assistant")
print("=" * 40)
messages = []
while True:

    user_input = input("\nYou : ")
    # Save the user's message
    messages.append(
        {
            "role": "user",
            "content": user_input
        }
    )

    if user_input.lower() == "quit":
        print("\nAI  : Goodbye! Have a great day.")
        break

    response = client.chat.completions.create(
        model=os.getenv("MODEL"),
        messages=messages
    )

    ai_reply = response.choices[0].message.content

    print("\nAI :", ai_reply)

    # Save the AI's reply
    messages.append(
        {
            "role": "assistant",
            "content": ai_reply
        }
    )

    print("\n========== Conversation History ==========")

    for message in messages:
        print(f"{message['role'].title()} : {message['content']}")

    print("==========================================")
```

## Conclusion

In this tutorial, we improved our earlier AI assistant by adding conversation history.

The change was quite small. We created a Python list, stored each user message and assistant reply in it, and passed the complete list to Ollama with every request.

Now the assistant can understand follow-up questions because it receives the context of our earlier conversation.

This also helped me understand an important part of building AI applications: a model doesn't automatically know the full conversation. The application needs to manage the context and decide what information to send to the model.

There is still more we can improve, such as saving the conversation to a file so that it is available even after restarting the program. But for now, we have a simple assistant that can remember our conversation while it is running.

## Source Code

The complete code for this tutorial is available on GitHub:

<a href="https://github.com/aruncodes24/ai-learning-lab/tree/main/ai_assistant_with_conversation_memory" target="_blank" rel="noopener noreferrer">View the source code on GitHub →</a>
