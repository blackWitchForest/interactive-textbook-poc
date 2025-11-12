# Interactive Textbook Documentation

## Project Architecture

The interactive textbook is a client-side only application built with HTML, CSS, and JavaScript. The architecture is designed to be modular and extensible, allowing for the easy addition of new content and interactive exercise types.

The core components are:

*   **Content Renderer:** Responsible for rendering Markdown and LaTeX content.
*   **Exercise Engine:** Dynamically generates and evaluates interactive exercises.
*   **Java Environment:** Simulates a Java programming environment using a Java-to-JavaScript transpiler.

## Component Interaction

1.  The main `script.js` file will fetch the textbook content from a JSON file.
2.  The content, a mix of Markdown/LaTeX and exercise definitions, is passed to the Content Renderer.
3.  When an exercise is encountered, the Content Renderer passes the exercise definition to the Exercise Engine.
4.  The Exercise Engine generates the HTML for the exercise, handles user interaction, and provides feedback.
5.  For programming exercises, the Exercise Engine will use the Java Environment to "run" the user's code.

## Data Formats

### Textbook Content

The textbook content will be structured as a JSON file, with each chapter being an object containing an array of content blocks.

```json
{
  "chapters": [
    {
      "title": "Chapter 1: Introduction to Java",
      "content": [
        {
          "type": "markdown",
          "content": "This is a paragraph of text."
        },
        {
          "type": "multiple-choice",
          "question": "What is the capital of France?",
          "options": ["London", "Paris", "Berlin"],
          "answer": "Paris"
        },
        {
          "type": "fill-in-the-blank",
          "question": "The powerhouse of the cell is the [ ].",
          "answer": "mitochondria"
        },
        {
          "type": "java-programming",
          "problem": "Write a program that prints 'Hello, World!' to the console.",
          "solution": "public class HelloWorld {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, World!\");\n    }\n}"
        }
      ]
    }
  ]
}
```

### Exercise Definitions

*   **`multiple-choice`**:
    *   `question`: The question text.
    *   `options`: An array of possible answers.
    *   `answer`: The correct answer.
*   **`fill-in-the-blank`**:
    *   `question`: The question text, with `[ ]` representing the blank.
    *   `answer`: The correct answer.
*   **`java-programming`**:
    *   `problem`: A description of the programming problem.
    *   `solution`: A sample solution.
```
