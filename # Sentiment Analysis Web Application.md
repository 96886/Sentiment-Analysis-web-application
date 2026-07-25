\# Sentiment Analysis Web Application



**## 1. Project Title**



\*\*Sentiment Analysis Web Application Using HTML, CSS, and JavaScript\*\*



**---**



**# 2. Objective**



The objective of this project is to develop a simple web-based application that analyzes the sentiment of a sentence entered by the user. The application determines whether the sentiment is \*\*Positive\*\*, \*\*Negative\*\*, or \*\*Neutral\*\* using a keyword-based approach. This project helps users understand the basic concept of sentiment analysis and demonstrates how JavaScript can be used to process text directly in a web browser.



\---



**# 3. Methodology**



The project follows a simple keyword-matching methodology for sentiment analysis.



\### Step 1: User Input



\* The user enters a sentence in the text area.



\### Step 2: Text Processing



\* The entered sentence is converted into lowercase.

\* The sentence is split into individual words.



\### Step 3: Keyword Comparison



\* Each word is compared with predefined positive and negative word lists.

\* Positive words increase the positive score.

\* Negative words increase the negative score.



\### Step 4: Sentiment Analysis



\* If the positive score is greater than the negative score, the result is \*\*Positive\*\*.

\* If the negative score is greater than the positive score, the result is \*\*Negative\*\*.

\* If both scores are equal, the result is \*\*Neutral\*\*.



\### Step 5: Display Result



\* The application displays the sentiment along with a corresponding emoji and color.



\---



**# 4. Software Used**



\## HTML (HyperText Markup Language)



HTML is used to create the structure of the web page. It includes the heading, text area, button, and result display section.



\### Purpose



\* Design the webpage layout

\* Create input fields

\* Display the output



\---



\## CSS (Cascading Style Sheets)



CSS is used to enhance the appearance of the application.



\### Purpose



\* Improve user interface

\* Add colors and fonts

\* Create responsive layout

\* Style buttons and text area



\---



\## JavaScript



JavaScript provides the functionality of the application.



\### Purpose



\* Read user input

\* Process the sentence

\* Compare words with predefined lists

\* Calculate positive and negative scores

\* Display the final sentiment



\---



**# 5. Flowchart**



```text

&#x20;              START

&#x20;                 │

&#x20;                 ▼

&#x20;     User Enters a Sentence

&#x20;                 │

&#x20;                 ▼

&#x20;     Convert Text to Lowercase

&#x20;                 │

&#x20;                 ▼

&#x20;     Split Sentence into Words

&#x20;                 │

&#x20;                 ▼

&#x20;Compare Each Word with Positive

&#x20;  and Negative Keyword Lists

&#x20;                 │

&#x20;                 ▼

&#x20;Count Positive and Negative Scores

&#x20;                 │

&#x20;                 ▼

&#x20;     Is Positive Score Greater?

&#x20;           ┌──────────────┐

&#x20;       YES │              │ NO

&#x20;           ▼              ▼

&#x20;Display Positive   Is Negative Score Greater?

&#x20;                           ┌──────────────┐

&#x20;                       YES │              │ NO

&#x20;                           ▼              ▼

&#x20;                Display Negative   Display Neutral

&#x20;                           │

&#x20;                           ▼

&#x20;                          END

```



\---



**# 6. Advantages**



\* Easy to understand and implement

\* User-friendly interface

\* Runs completely in the browser

\* No internet connection required after loading

\* No database or backend required

\* Fast sentiment analysis



\---



**# 7. Limitations**



\* Uses only keyword matching

\* Cannot understand context or sarcasm

\* Limited vocabulary

\* Accuracy depends on predefined word lists



\---



**# 8. Future Enhancements**



\* Integrate Machine Learning models

\* Use Natural Language Processing (NLP)

\* Support multiple languages

\* Display confidence percentage

\* Store analysis history

\* Add charts and graphical reports

\* Integrate Python (Flask) or Node.js backend for advanced sentiment analysis



\---



**# 9. Conclusion**



The \*\*Sentiment Analysis Web Application\*\* is a simple web-based project that classifies user-entered text as \*\*Positive\*\*, \*\*Negative\*\*, or \*\*Neutral\*\*. It demonstrates the use of HTML, CSS, and JavaScript to build an interactive application without requiring a backend. Although it uses a basic keyword-matching technique, it effectively introduces the fundamental concepts of sentiment analysis and can be extended using advanced Natural Language Processing techniques in future versions.



