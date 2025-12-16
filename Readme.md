React & JavaScript Basics
1. What is React and why is it used?
2. Difference between props and state
3. What is useState?
4. What is JSX?
5. What is the virtual DOM?

Ans 1.What is React and why is it used?
React is a JavaScript library used to build user interfaces, especially single-page applications (SPAs).
Why React is used:-
(a) Component-based → UI is broken into reusable pieces
(b) Fast rendering → Uses Virtual DOM
(c) Reusable code → Less duplication
(d) Easy state management
(e) Strong ecosystem & community

Ans 2. Difference between Props and State

| Props                      | State                           |
| -------------------------- | ------------------------------- |
| Passed from parent         | Managed inside component        |
| Read-only                  | Mutable                         |
| Cannot be changed by child | Can be changed using `setState` |
| Used to pass data          | Used to manage dynamic data     |


Ans 3. What is useState?
useState is a React Hook that allows functional components to store and update state values.
eg: const [state, setState] = useState(initialValue);


Ans 4. What is JSX?
JSX is a syntax extension for JavaScript that allows developers to write UI elements using HTML-like syntax inside JavaScript code.
eg: const element = <h1>Hello React</h1>;


Ans 5. What is the Virtual DOM?

The Virtual DOM is a lightweight copy of the real DOM kept in memory.

How it works:
State changes
React creates a new Virtual DOM
React compares old vs new (diffing)
Updates only changed parts in real DOM

Benefits:
Faster UI updates
Better performance
Efficient rendering