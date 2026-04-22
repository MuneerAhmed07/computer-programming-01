const quizData = [
  {
    "id": 1,
    "question": "Who is known as the \"Father of the C Programming Language\"?",
    "options": ["Bjarne Stroustrup", "Dennis Ritchie", "James Gosling", "Guido van Rossum"],
    "correctAnswer": 1
  },
  {
    "id": 2,
    "question": "Which of the following is an example of a \"High-Level Language\"?",
    "options": ["Assembly", "Machine Code", "Python", "Binary"],
    "correctAnswer": 2
  },
  {
    "id": 3,
    "question": "What is a \"Syntax Error\"?",
    "options": ["An error during program execution", "A violation of the language's grammatical rules", "A logical flaw in the code", "A hardware failure"],
    "correctAnswer": 1
  },
  {
    "id": 4,
    "question": "The process of finding and fixing errors in a program is called:",
    "options": ["Compiling", "Executing", "Debugging", "Scanning"],
    "correctAnswer": 2
  },
  {
    "id": 5,
    "question": "Which of the following is used to convert the entire source code into machine code at once?",
    "options": ["Interpreter", "Compiler", "Linker", "Assembler"],
    "correctAnswer": 1
  },
  {
    "id": 6,
    "question": "An Interpreter executes code in which manner?",
    "options": ["All at once after compilation", "Line by line", "Only when requested by the user", "In reverse order"],
    "correctAnswer": 1
  },
  {
    "id": 7,
    "question": "What is the result of the expression 10 % 3 in most programming languages?",
    "options": ["3", "3.33", "1", "0"],
    "correctAnswer": 2
  },
  {
    "id": 8,
    "question": "Which data type is used to store a single character?",
    "options": ["String", "Int", "Float", "Char"],
    "correctAnswer": 3
  },
  {
    "id": 9,
    "question": "In programming, what is a \"Variable\"?",
    "options": ["A fixed constant that never changes", "A named memory location that stores data", "A type of syntax error", "A hardware component"],
    "correctAnswer": 1
  },
  {
    "id": 10,
    "question": "A loop that never ends is called a/an:",
    "options": ["While loop", "For loop", "Infinite loop", "Nested loop"],
    "correctAnswer": 2
  },
  {
    "id": 11,
    "question": "Which statement is used to exit from a loop prematurely?",
    "options": ["Exit", "Return", "Break", "Stop"],
    "correctAnswer": 2
  },
  {
    "id": 12,
    "question": "The \"if-else\" statement is an example of a:",
    "options": ["Iteration structure", "Selection structure", "Sequential structure", "Looping structure"],
    "correctAnswer": 1
  },
  {
    "id": 13,
    "question": "What is \"Recursion\"?",
    "options": ["A function that calls itself", "A loop that runs 10 times", "A way to delete variables", "A method of sorting arrays"],
    "correctAnswer": 0
  },
  {
    "id": 14,
    "question": "Which loop is guaranteed to execute its block of code at least once?",
    "options": ["For loop", "While loop", "Do-While loop", "If-Else"],
    "correctAnswer": 2
  },
  {
    "id": 15,
    "question": "What is the \"Scope\" of a variable?",
    "options": ["The total size of the variable in bytes", "The region of the program where the variable is accessible", "The time it takes to execute a function", "The name given to a variable"],
    "correctAnswer": 1
  },
  {
    "id": 16,
    "question": "A \"Header File\" (e.g., .h in C++) typically contains:",
    "options": ["The main logic of the program", "Function declarations and macros", "Documentation only", "Compiled machine code"],
    "correctAnswer": 1
  },
  {
    "id": 17,
    "question": "Which of the following is the standard entry point of a C, C++, or Java program?",
    "options": ["Start()", "Main()", "Begin()", "Init()"],
    "correctAnswer": 1
  },
  {
    "id": 18,
    "question": "The \"continue\" statement is used to:",
    "options": ["Terminate the entire program", "Skip the rest of the current iteration and move to the next", "Restart the loop from the beginning", "Pause execution for a few seconds"],
    "correctAnswer": 1
  },
  {
    "id": 19,
    "question": "What is an \"Argument\" in programming?",
    "options": ["A type of error", "A value passed to a function", "A comment in the code", "The name of a program"],
    "correctAnswer": 1
  },
  {
    "id": 20,
    "question": "Which operator is used for \"Logical AND\"?",
    "options": ["||", "!", "&&", "&"],
    "correctAnswer": 2
  },
  {
    "id": 21,
    "question": "Which of the following is NOT one of the primary pillars of OOP?",
    "options": ["Encapsulation", "Inheritance", "Compilation", "Polymorphism"],
    "correctAnswer": 2
  },
  {
    "id": 22,
    "question": "What is a \"Class\" in OOP?",
    "options": ["A specific instance of an object", "A blueprint for creating objects", "A type of array", "A function that returns nothing"],
    "correctAnswer": 1
  },
  {
    "id": 23,
    "question": "The process of hiding internal details and showing only necessary functionality is:",
    "options": ["Encapsulation", "Abstraction", "Inheritance", "Overloading"],
    "correctAnswer": 1
  },
  {
    "id": 24,
    "question": "\"Inheritance\" allows a class to:",
    "options": ["Hide its data from other classes", "Acquire properties and behavior from another class", "Call itself recursively", "Be used as a main function"],
    "correctAnswer": 1
  },
  {
    "id": 25,
    "question": "What is \"Polymorphism\"?",
    "options": ["The ability of a function to take different forms", "The process of deleting objects", "A way to secure data", "Inheriting from multiple classes"],
    "correctAnswer": 0
  },
  {
    "id": 26,
    "question": "A \"Constructor\" is a special function that is automatically called:",
    "options": ["When the program finishes", "When an object is created", "When an error occurs", "Every time a loop runs"],
    "correctAnswer": 1
  },
  {
    "id": 27,
    "question": "Wrapping data (variables) and methods (functions) into a single unit is called:",
    "options": ["Abstraction", "Polymorphism", "Encapsulation", "Inheritance"],
    "correctAnswer": 2
  },
  {
    "id": 28,
    "question": "In OOP, a \"Destructor\" is used to:",
    "options": ["Create a new class", "Free up memory when an object is destroyed", "Copy an object", "Initialize variables"],
    "correctAnswer": 1
  },
  {
    "id": 29,
    "question": "Which keyword is used to refer to the current instance of a class in Java or C++?",
    "options": ["Self", "This", "Instance", "Me"],
    "correctAnswer": 1
  },
  {
    "id": 30,
    "question": "What is \"Method Overloading\"?",
    "options": ["Multiple methods with the same name but different parameters", "A method that calls another method", "A method that is too long to compile", "Deleting a method from a class"],
    "correctAnswer": 0
  },
  {
    "id": 31,
    "question": "What is the index of the first element in an array in most programming languages?",
    "options": ["1", "-1", "0", "10"],
    "correctAnswer": 2
  },
  {
    "id": 32,
    "question": "A \"Pointer\" is a variable that stores:",
    "options": ["A whole number", "A character string", "The memory address of another variable", "A boolean value"],
    "correctAnswer": 2
  },
  {
    "id": 33,
    "question": "In C++, which operator is used to access the value at the address stored in a pointer?",
    "options": ["&", "*", "->", "#"],
    "correctAnswer": 1
  },
  {
    "id": 34,
    "question": "Which data structure is used for \"First In, First Out\" (FIFO)?",
    "options": ["Stack", "Tree", "Queue", "Linked List"],
    "correctAnswer": 2
  },
  {
    "id": 35,
    "question": "The size of a standard Array is usually:",
    "options": ["Dynamic (changes automatically)", "Fixed at the time of declaration", "Only 10 elements", "Unlimited"],
    "correctAnswer": 1
  },
  {
    "id": 36,
    "question": "Which of the following is NOT a reserved keyword in the C language?",
    "options": ["auto", "volatile", "main", "default"],
    "correctAnswer": 2
  },
  {
    "id": 37,
    "question": "What is the purpose of a \"try-catch\" block?",
    "options": ["To speed up the code", "To handle exceptions and errors during runtime", "To create a loop", "To define a class"],
    "correctAnswer": 1
  },
  {
    "id": 38,
    "question": "In Java, which keyword is used to prevent a variable from being modified (making it a constant)?",
    "options": ["Static", "Private", "Final", "Volatile"],
    "correctAnswer": 2
  },
  {
    "id": 39,
    "question": "Which of the following is considered a \"Backend\" programming language or framework?",
    "options": ["HTML", "CSS", "Python (Django/Flask)", "JavaScript (Vanilla)"],
    "correctAnswer": 2
  },
  {
    "id": 40,
    "question": "The binary representation of the decimal number 5 is:",
    "options": ["100", "101", "110", "111"],
    "correctAnswer": 1
  },
  {
    "id": 41,
    "question": "A \"Null Pointer\" points to:",
    "options": ["The first element of an array", "No valid memory location", "The main function", "The stack"],
    "correctAnswer": 1
  },
  {
    "id": 42,
    "question": "What does SQL stand for?",
    "options": ["Simple Query Language", "Structured Query Language", "Standard Query Logic", "Sequential Query List"],
    "correctAnswer": 1
  },
  {
    "id": 43,
    "question": "Which language is primarily used for native Android app development?",
    "options": ["Swift", "Java / Kotlin", "Objective-C", "PHP"],
    "correctAnswer": 1
  },
  {
    "id": 44,
    "question": "What is an \"IDE\"?",
    "options": ["Internal Data Element", "Integrated Development Environment", "Input Device Equipment", "International Developer Engine"],
    "correctAnswer": 1
  },
  {
    "id": 45,
    "question": "The standard extension of a Python source file is:",
    "options": [".c", ".java", ".py", ".cpp"],
    "correctAnswer": 2
  },
  {
    "id": 46,
    "question": "Which of these is used for a multi-line comment in C, C++, or Java?",
    "options": ["//", "#", "/* */", ""],
    "correctAnswer": 2
  },
  {
    "id": 47,
    "question": "What is \"Garbage Collection\" in programming?",
    "options": ["Deleting old code files", "Automatic memory management (freeing unused memory)", "A type of syntax error", "Cleaning the hardware keyboard"],
    "correctAnswer": 1
  },
  {
    "id": 48,
    "question": "A Boolean variable can hold which of the following values?",
    "options": ["Any number", "Only True or False", "A single character", "A sequence of text"],
    "correctAnswer": 1
  },
  {
    "id": 49,
    "question": "What is the \"Time Complexity\" of a Linear Search algorithm?",
    "options": ["O(1)", "O(n)", "O(log n)", "O(n^2)"],
    "correctAnswer": 1
  },
  {
    "id": 50,
    "question": "Which company originally developed the Java programming language?",
    "options": ["Microsoft", "Apple", "Sun Microsystems", "Google"],
    "correctAnswer": 2
  }
];