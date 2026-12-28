---
title: "Python Practical Examples: Writing Clean and Reusable Code"
date: 2026-12-28 10:00:00 +0530
categories:
  - Programming
tags:
  - python
  - programming
  - tutorials
description: "Explore practical Python examples covering functions, lists, dictionaries, error handling, and object-oriented programming."
author: arun
toc: true
toc_label: "On this page"
toc_icon: "list"
read_time: true
---

Python is a versatile programming language known for its readability and simplicity. Whether you're building backend applications, automating tasks, or working with data, Python provides powerful tools to get things done.

In this tutorial, let's explore a few practical Python examples.

## 1. Working with Functions

Functions help us organise code into reusable blocks.

```python
def calculate_total(price, quantity):
    return price * quantity


total = calculate_total(250, 3)

print(f"Total amount: ₹{total}")
```

**Output:**

```text
Total amount: ₹750
```

## 2. Working with Lists

Lists allow us to store and manage multiple values.

```python
languages = ["Python", "JavaScript", "Swift", "Java"]

for language in languages:
    print(language)
```

**Output:**

```text
Python
JavaScript
Swift
Java
```

We can also filter values using list comprehensions.

```python
numbers = [10, 15, 20, 25, 30, 35]

even_numbers = [
    number for number in numbers
    if number % 2 == 0
]

print(even_numbers)
```

**Output:**

```text
[10, 20, 30]
```

## 3. Working with Dictionaries

Dictionaries store information as key-value pairs.

```python
developer = {
    "name": "Arun",
    "role": "Software Engineer",
    "language": "Python"
}

print(developer["name"])
print(developer["role"])
```

**Output:**

```text
Arun
Software Engineer
```

## 4. Handling Exceptions

Exception handling helps applications deal with unexpected errors gracefully.

```python
def divide_numbers(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return "Cannot divide by zero"


print(divide_numbers(20, 5))
print(divide_numbers(20, 0))
```

**Output:**

```text
4.0
Cannot divide by zero
```

## 5. Object-Oriented Programming

Python supports object-oriented programming through classes and objects.

```python
class Developer:

    def __init__(self, name, language):
        self.name = name
        self.language = language

    def introduce(self):
        print(
            f"I'm {self.name}, "
            f"and I work with {self.language}."
        )


developer = Developer("Arun", "Python")

developer.introduce()
```

**Output:**

```text
I'm Arun, and I work with Python.
```

## 6. A Practical Example: Finding the Largest Number

Let's combine functions and basic conditional logic to solve a simple problem.

```python
def find_largest(numbers):
    if not numbers:
        return None

    largest = numbers[0]

    for number in numbers:
        if number > largest:
            largest = number

    return largest


values = [12, 45, 23, 89, 34]

result = find_largest(values)

print(f"Largest number: {result}")
```

**Output:**

```text
Largest number: 89
```

## Conclusion

These examples demonstrate some fundamental Python concepts, including functions, lists, dictionaries, exception handling, and object-oriented programming.

The best way to improve your programming skills is to practise regularly, experiment with examples, and build small projects.

Happy coding!
