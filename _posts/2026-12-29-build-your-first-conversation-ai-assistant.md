---
categories:
- AI
- Python
date: 2026-12-29
header:
  teaser: /assets/images/posts/2026-12-29-build-your-first-conversation-ai-assistant/featured_image.webp
tags:
- ollama
- python
- qwen
- local-ai
- ai-assistant
description: "Learn how to build a local AI assistant using Python and Ollama. Download Qwen3, connect it to Python, and create an interactive terminal chatbot."
categories: [AI, Python]
title: Build Your First Conversation AI Assistant with Ollama
author: arun
author_profile: true
toc: true
---
![Build Your First Conversation AI Assistant with Ollama](/assets/images/posts/2026-12-29-build-your-first-conversation-ai-assistant/featured_image.webp){: .post-featured-image}
I wanted to try running an AI model locally instead of depending on an
online AI service for every experiment. I came across
<a href="https://ollama.com/" target="_blank" rel="noopener noreferrer">Ollama</a>, which makes it simple to download and run
language models on a local machine.

In this post, I'll walk through how I set up Ollama, downloaded the
`qwen3:4b` model, and built a small Python application that lets me ask
questions from the terminal.

By the end, we'll have a basic conversation-style assistant running
locally.

## What we'll build

The application will:

-   Run an AI model locally using Ollama.
-   Send questions from a Python program.
-   Display the model's answers in the terminal.
-   Keep accepting questions until we type `quit`.

This is a simple starting point. It is not a full ChatGPT replacement,
but it helps explain the basic connection between a Python application
and a language model.

## 1. Install Python

First, make sure Python is installed on your computer.

You can check by opening the terminal and running:

``` bash
python3 --version
```

If Python is not installed, download it from the <a href="https://www.python.org/downloads/" target="_blank" rel="noopener noreferrer">official Python website</a>.

## 2. Install Ollama

Next, install Ollama. On macOS, I used the installation command shown on
the Ollama website:

``` bash
curl -fsSL https://ollama.com/install.sh | sh
```

The installer downloads and sets up Ollama. After installation, the
`ollama` command should be available in the terminal.

![Ollama installation in the
terminal](/assets/images/posts/2026-12-29-build-your-first-conversation-ai-assistant/ollama-install.webp)

You can also follow the instructions for your operating system on the
<a href="https://ollama.com/download" target="_blank" rel="noopener noreferrer">Ollama download page</a>.

## 3. Download an AI model

Ollama needs a model to generate responses. For this example, I used
`qwen3:4b`.

Run:

``` bash
ollama pull qwen3:4b
```

This downloads the model to your computer. The download size and time
depend on your internet connection.

![Downloading the qwen3:4b model with
Ollama](/assets/images/posts/2026-12-29-build-your-first-conversation-ai-assistant/ollama-pull-model.webp)

## 4. Test the model

Once the download is complete, let's check whether the model is working.

``` bash
ollama run qwen3:4b
```

Ollama opens an interactive prompt. Type a simple question:

``` text
hello
```

The model should respond in the terminal. You can try a few more
questions. To leave this interactive session, use `/bye`.

![Testing qwen3:4b in the
terminal](/assets/images/posts/2026-12-29-build-your-first-conversation-ai-assistant/ollama-test-model.webp)

At this point, the model is running locally. Now let's connect it to
Python.

## 5. Create a Python project

Create a folder for the project and open it in VS Code.

``` bash
mkdir ai_agent
cd ai_agent
code .
```

If the `code` command is not available, open VS Code and choose **File →
Open Folder** to open the `ai_agent` folder.

## 6. Create and activate a virtual environment

I prefer using a virtual environment so the packages for this project
stay separate from other Python projects.

Create it with:

``` bash
python3 -m venv .venv
```

Activate it on macOS or Linux:

``` bash
source .venv/bin/activate
```

On Windows, use:

``` powershell
.venv\Scripts\activate
```

After activation, you should see `(.venv)` at the beginning of your
terminal prompt.

## 7. Install the required packages

For this example, I'm using the OpenAI Python library and
`python-dotenv`.

``` bash
pip install openai python-dotenv
```

Why these packages?

-   `openai` provides a convenient Python client for chat-completion
    requests. Ollama supports an OpenAI-compatible API.
-   `python-dotenv` loads settings from a `.env` file.

## 8. Add the configuration

Create a file named `.env` in the project folder:

``` env
BASE_URL=http://localhost:11434/v1
API_KEY=ollama
MODEL=qwen3:4b
```

A quick explanation:

-   `BASE_URL` is the local API address exposed by Ollama. The default
    port is `11434`.
-   `API_KEY` is required by the OpenAI client interface. For this local
    Ollama example, the value is a placeholder; it is not a real cloud
    API key.
-   `MODEL` is the model name we downloaded. You can change it to
    another model that is available in your Ollama installation.

Keep `.env` out of Git. Add these lines to a `.gitignore` file:

``` gitignore
.venv/
.env
__pycache__/
```

Do not put real cloud-provider API keys in a public repository.

## 9. Create the first Python program

Create a file named `hello_ai.py`.

This first version sends one predefined question to the model and prints
the answer.

``` python
from openai import OpenAI
from dotenv import load_dotenv
import os

# Load configuration from the .env file
load_dotenv()

# Create a client that communicates with Ollama
client = OpenAI(
    base_url=os.getenv("BASE_URL"),
    api_key=os.getenv("API_KEY")
)

# Send a question to the AI model
response = client.chat.completions.create(
    model=os.getenv("MODEL"),
    messages=[
        {
            "role": "user",
            "content": "What is Artificial Intelligence?"
        }
    ]
)

# Display the response
print(response.choices[0].message.content)
```

Let's understand the important parts:

1.  `load_dotenv()` reads the values from our `.env` file.
2.  `OpenAI(...)` creates the client. We pass Ollama's local API address
    and the API key placeholder.
3.  `client.chat.completions.create(...)` sends a message to the model.
4.  `response.choices[0].message.content` gets the generated answer.

The Python program sends the request to Ollama, and Ollama passes it to
the model running on our machine.

## 10. Run the program

Make sure Ollama is running, then execute:

``` bash
python hello_ai.py
```

The program sends the question to the model and prints its response. The
first response can take a little time, especially while the model is
loading.

![Running hello_ai.py and receiving an AI
response](/assets/images/posts/2026-12-29-build-your-first-conversation-ai-assistant/hello-ai-output.webp)

We can change the question in the `messages` section. For example:

``` python
messages=[
    {
        "role": "user",
        "content": "Write a poem about the Sun"
    }
]
```

Run the program again to see a different response.

![Example response to the poem
prompt](/assets/images/posts/2026-12-29-build-your-first-conversation-ai-assistant/hello-ai-poem.webp)

This small application acts as a bridge between the user and the AI
model:

-   Our program sends a prompt.
-   The AI model generates a response.
-   Our program displays the response.

That is the basic request-and-response cycle behind many AI-powered
applications.

There is one limitation, though: every time I want to ask a different
question, I have to edit the Python file. It would be much more useful
if I could type questions directly in the terminal.

Let's fix that.

## 11. Turn it into a conversation-style assistant

Create another file named `assistant.py`.

This version uses a `while` loop to keep asking for input. It sends each
question to the model and displays the answer. Type `quit` when you want
to exit.

``` python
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

while True:
    user_input = input("\\nYou : ")

    if user_input.lower() == "quit":
        print("\\nAI  : Goodbye! Have a great day.")
        break

    response = client.chat.completions.create(
        model=os.getenv("MODEL"),
        messages=[
            {
                "role": "user",
                "content": user_input
            }
        ]
    )

    print("\\nAI :", response.choices[0].message.content)
```

The main change is the `while True` loop.

-   `input()` waits for a question from the user.
-   The program sends that question to Ollama.
-   The response is printed in the terminal.
-   If the user types `quit`, the loop stops.

## 12. Run your assistant

Run:

``` bash
python assistant.py
```

Now ask a question. For example:

``` text
You : What's Newton's third law?
```

The assistant will generate an answer.

![Conversation assistant answering the first
question](/assets/images/posts/2026-12-29-build-your-first-conversation-ai-assistant/assistant-first-question.webp)

You can ask another question without restarting the program:

``` text
You : What's the square of 2?
```

![Conversation assistant answering another
question](/assets/images/posts/2026-12-29-build-your-first-conversation-ai-assistant/assistant-second-question.webp)

When you're finished, type:

``` text
quit
```

![Conversation assistant quiting
question](/assets/images/posts/2026-12-29-build-your-first-conversation-ai-assistant/quit-assistant.webp)

That's it! We have built a small terminal-based AI assistant using
Python and Ollama.

## One thing to understand

This is a simple interactive assistant, but it does not yet remember
previous messages. Each request sends only the latest user question to
the model. So, although we can ask multiple questions in the same run,
the model does not automatically know what we discussed earlier.

![Conversation assistant not remember previous
question](/assets/images/posts/2026-12-29-build-your-first-conversation-ai-assistant/assistant-not-remeber-previous-message.webp)

As you can see, the assistant couldn't remember that I had already told it my name in the previous message.

If you look at our Python code, every time we send a question, we only pass the latest user message to the model. We are not sending the previous conversation along with it.

So, even though we can ask multiple questions without restarting the program, the model treats each question as a new conversation.

We can improve it later by storing the conversation history and sending
previous messages along with each new question.

## Conclusion

That was my first experience building a small AI assistant using Python and Ollama.

We started by installing Ollama, downloading the Qwen model, and testing it from the terminal. Then we connected the model to Python and built a simple application where we can ask questions and get answers without depending on an online AI service.

There is still room for improvement. Our assistant doesn't remember previous conversations yet, but that's something we can work on in another tutorial.

What I liked most about this experiment is how simple it was to get started. With just a few lines of Python code, we were able to connect to a locally running AI model and build something useful.

If you're interested in learning how AI applications work, I think this is a good place to start. Try it yourself, experiment with different models, and see what you can build!

## Source Code

You can find the complete Python code used in this tutorial on GitHub:

<a href="https://github.com/aruncodes24/ai-learning-lab/tree/main/first_ai_assitant" target="_blank" rel="noopener noreferrer">View the complete source code on GitHub →</a>


## What's next?

Now that we have a basic AI assistant running, I wanted to
improve it further.

One limitation is that our assistant cannot remember previous
messages. Every question is treated as a new conversation.

In the next tutorial, I'll solve this by adding conversation
history to our Python application.

Read the next tutorial:
<a href="/ai/python/2026/12/30/build-ai-assistant-with-conversation-memory.html" target="_blank" rel="noopener noreferrer">Add Conversation Memory to a Python AI Assistant with Ollama</a>