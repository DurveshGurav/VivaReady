// VivaReady question bank v1 — rule-based, no AI cost, works offline.
// Each entry: concept detected in code -> questions with short answers.
export const BANK = {
  java: [
    { match: /class\s+\w+/, concept: 'Class & Object', qs: [
      ['What is a class?', 'A class is a blueprint/template that defines properties (fields) and behaviour (methods) of objects.'],
      ['What is an object?', 'An object is an instance of a class, created with the new keyword, stored in heap memory.'],
    ]},
    { match: /extends\s+\w+/, concept: 'Inheritance', qs: [
      ['What is inheritance?', 'Inheritance lets a child class reuse fields and methods of a parent class using extends. It supports code reuse.'],
      ['Which class is the parent of all Java classes?', 'java.lang.Object. Every class implicitly extends Object.'],
    ]},
    { match: /interface\s+\w+|implements\s+\w+/, concept: 'Interface', qs: [
      ['What is an interface?', 'An interface is a contract of abstract methods. A class implements it and must define all its methods.'],
      ['Why use interfaces?', 'For abstraction and multiple inheritance of type — a class can implement many interfaces.'],
    ]},
    { match: /public\s+static\s+void\s+main/, concept: 'main method', qs: [
      ['Why is main() public static void?', 'public so JVM can call it, static so no object is needed, void because it returns nothing. String[] args takes command-line arguments.'],
    ]},
    { match: /for\s*\(|while\s*\(/, concept: 'Loops', qs: [
      ['Difference between for and while loop?', 'for is used when iterations are known; while when the condition decides. do-while runs at least once.'],
    ]},
    { match: /\[\]/, concept: 'Arrays', qs: [
      ['What is an array?', 'A fixed-size collection of same-type elements stored in contiguous memory, accessed by index starting at 0.'],
    ]},
    { match: /try\s*\{|catch\s*\(/, concept: 'Exception Handling', qs: [
      ['What is exception handling?', 'Handling runtime errors with try-catch-finally so the program does not crash. finally always executes.'],
      ['Checked vs unchecked exception?', 'Checked are verified at compile time (IOException); unchecked occur at runtime (NullPointerException).'],
    ]},
    { match: /Scanner|BufferedReader/, concept: 'Input', qs: [
      ['How do you take user input in Java?', 'Using Scanner (java.util) with nextInt(), nextLine() etc., or BufferedReader for faster input.'],
    ]},
    { match: /static\s/, concept: 'static keyword', qs: [
      ['What does static mean?', 'Static members belong to the class, not objects. One copy shared by all objects; called as ClassName.method().'],
    ]},
    { match: /this\./, concept: 'this keyword', qs: [
      ['What is the this keyword?', 'this refers to the current object. Used to differentiate instance variables from parameters with the same name.'],
    ]},
    { match: /String/, concept: 'Strings', qs: [
      ['Why are Strings immutable in Java?', 'For security, caching (string pool) and thread safety. Any change creates a new String object.'],
      ['== vs equals() for Strings?', '== compares references (memory address); equals() compares actual content. Always use equals() for values.'],
    ]},
    { match: /JFrame|JPanel|JButton/, concept: 'Swing GUI', qs: [
      ['What is Java Swing?', 'A GUI toolkit (javax.swing) to build desktop windows with components like JFrame, JButton, JLabel.'],
      ['What is an event listener?', 'Code that runs when user acts — e.g. ActionListener runs on button click.'],
    ]},
  ],
  c: [
    { match: /printf|scanf/, concept: 'printf/scanf', qs: [
      ['Difference between printf and scanf?', 'printf prints formatted output; scanf reads formatted input. scanf needs & (address) for variables.'],
    ]},
    { match: /for\s*\(|while\s*\(/, concept: 'Loops', qs: [
      ['Entry-controlled vs exit-controlled loop?', 'for/while check condition first (entry); do-while checks after, so body runs at least once (exit).'],
    ]},
    { match: /\*\w+|&\w+/, concept: 'Pointers', qs: [
      ['What is a pointer?', 'A variable that stores the memory address of another variable. * dereferences, & gives address.'],
    ]},
    { match: /struct\s+\w+/, concept: 'Structures', qs: [
      ['What is a structure?', 'A user-defined type grouping different data types under one name. Members accessed with dot operator.'],
    ]},
    { match: /malloc|calloc|free/, concept: 'Dynamic Memory', qs: [
      ['malloc vs calloc?', 'malloc allocates uninitialized memory; calloc allocates and zero-initializes. free() releases memory.'],
    ]},
    { match: /#include/, concept: 'Header files', qs: [
      ['Why #include<stdio.h>?', 'It includes declarations of standard input/output functions like printf and scanf.'],
    ]},
    { match: /int\s+main/, concept: 'main function', qs: [
      ['Why does main return int?', 'It returns exit status to the OS. return 0 means successful execution.'],
    ]},
    { match: /\[\]/, concept: 'Arrays', qs: [
      ['What is an array in C?', 'Collection of same-type elements in contiguous memory. Name of array is address of first element.'],
    ]},
  ],
  cpp: [
    { match: /class\s+\w+/, concept: 'Class & Object', qs: [
      ['Class vs structure in C++?', 'Class members are private by default; struct members are public by default.'],
    ]},
    { match: /cout|cin/, concept: 'cout/cin', qs: [
      ['What are cout and cin?', 'cout is output stream (<< insertion), cin is input stream (>> extraction), from iostream.'],
    ]},
    { match: /public:|private:/, concept: 'Access specifiers', qs: [
      ['Public vs private?', 'Public members are accessible outside class; private only inside class. This is encapsulation.'],
    ]},
    { match: /virtual|override/, concept: 'Polymorphism', qs: [
      ['What is polymorphism?', 'Same function behaving differently — compile-time (overloading) and runtime (overriding with virtual).'],
    ]},
    { match: /:\s*public\s+\w+/, concept: 'Inheritance', qs: [
      ['Types of inheritance?', 'Single, multiple, multilevel, hierarchical and hybrid.'],
    ]},
  ],
  python: [
    { match: /def\s+\w+/, concept: 'Functions', qs: [
      ['What is a function in Python?', 'A reusable block defined with def. It can take parameters and return values.'],
    ]},
    { match: /for\s+\w+\s+in|while\s/, concept: 'Loops', qs: [
      ['How does for loop work in Python?', 'It iterates over a sequence (list, range, string) item by item — no index needed.'],
    ]},
    { match: /class\s+\w+/, concept: 'OOP in Python', qs: [
      ['What is self?', 'self refers to the current object, passed automatically as first parameter of methods.'],
    ]},
    { match: /\[.*\]/, concept: 'Lists', qs: [
      ['List vs tuple?', 'List is mutable (changeable) with []; tuple is immutable with ().'],
    ]},
    { match: /import\s+\w+/, concept: 'Modules', qs: [
      ['What is a module?', 'A file of Python code (functions/classes) reused via import, e.g. math, random.'],
    ]},
    { match: /try:|except/, concept: 'Exception Handling', qs: [
      ['How are exceptions handled in Python?', 'try-except-finally blocks catch runtime errors so program continues gracefully.'],
    ]},
    { match: /print\(|input\(/, concept: 'Input/Output', qs: [
      ['What does input() return?', 'Always a string. Convert with int() or float() for numbers.'],
    ]},
  ],
  html: [
    { match: /<html/i, concept: 'HTML structure', qs: [
      ['What is HTML?', 'HyperText Markup Language — standard language to structure web pages using tags.'],
      ['head vs body?', 'head contains metadata (title, links); body contains visible content.'],
    ]},
    { match: /<form/i, concept: 'Forms', qs: [
      ['GET vs POST method?', 'GET sends data in URL (visible, limited); POST sends in request body (hidden, larger data).'],
    ]},
    { match: /<table/i, concept: 'Tables', qs: [
      ['Table tags?', 'table = table, tr = row, th = header cell, td = data cell.'],
    ]},
    { match: /<a\s/i, concept: 'Links', qs: [
      ['How to create a hyperlink?', 'Anchor tag <a href="url">text</a>. href holds destination.'],
    ]},
    { match: /<img/i, concept: 'Images', qs: [
      ['Why alt attribute in img?', 'Alternative text shown if image fails to load; also helps accessibility and SEO.'],
    ]},
    { match: /style=|<style/i, concept: 'CSS', qs: [
      ['Types of CSS?', 'Inline (style attribute), internal (<style> in head), external (separate .css file — best practice).'],
    ]},
  ],
  sql: [
    { match: /SELECT/i, concept: 'SELECT', qs: [
      ['What does SELECT do?', 'Retrieves data from tables. WHERE filters rows, ORDER BY sorts, GROUP BY groups.'],
    ]},
    { match: /JOIN/i, concept: 'JOINs', qs: [
      ['Types of JOIN?', 'INNER (matching rows), LEFT (all left + matching), RIGHT, FULL OUTER.'],
    ]},
    { match: /PRIMARY KEY/i, concept: 'Primary Key', qs: [
      ['What is a primary key?', 'Uniquely identifies each row; cannot be NULL or duplicate.'],
      ['Primary vs foreign key?', 'Foreign key references primary key of another table, linking tables.'],
    ]},
    { match: /CREATE TABLE/i, concept: 'DDL', qs: [
      ['DDL vs DML?', 'DDL defines structure (CREATE, ALTER, DROP); DML manipulates data (INSERT, UPDATE, DELETE).'],
    ]},
    { match: /WHERE/i, concept: 'WHERE clause', qs: [
      ['WHERE vs HAVING?', 'WHERE filters rows before grouping; HAVING filters groups after GROUP BY.'],
    ]},
  ],
};

export function generateViva(language, code) {
  const entries = BANK[language] || [];
  const found = [];
  for (const e of entries) {
    if (e.match.test(code || '')) {
      for (const [q, a] of e.qs) found.push({ concept: e.concept, q, a });
    }
  }
  return found;
}
