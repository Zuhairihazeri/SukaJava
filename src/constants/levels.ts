export type Level = {
  id: number;
  title: string;
  briefing: string;
  blueprint: string;
  exercise: string;
  initialCode: string;
  expectedOutput: string;
};

export const LEVELS: Level[] = [
  {
    id: 0,
    title: "Java Home",
    briefing: "Java is a popular programming language used to develop mobile apps, web apps, desktop apps, games, and much more. It is an object-oriented language that allows for 'Write Once, Run Anywhere' capability.",
    blueprint: "public class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Hello World\");\n  }\n}",
    exercise: "Create a program that prints \"Welcome to SukaJava\" to the console.",
    initialCode: "public class Main {\n  public static void main(String[] args) {\n    // Type your code below\n    \n  }\n}",
    expectedOutput: "Welcome to SukaJava"
  },
  {
    id: 1,
    title: "Java Syntax",
    briefing: "Every Java program has a class name which must match the filename. The main() method is required and is the entry point for execution. Java is case-sensitive.",
    blueprint: "public class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Syntax is the set of rules.\");\n  }\n}",
    exercise: "Correct the following line and print \"Hello Syntax\": system.out.println(\"Hello Syntax\"); (Hint: Check the capitalization of System).",
    initialCode: "public class Main {\n  public static void main(String[] args) {\n    // Fix the line below\n    system.out.println(\"Hello Syntax\");\n  }\n}",
    expectedOutput: "Hello Syntax"
  },
  {
    id: 2,
    title: "Java Output",
    briefing: "The println() method is used to output values or print text in Java. You can also use print(), which does not insert a new line at the end.",
    blueprint: "public class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Hello World!\");\n    System.out.println(358);\n  }\n}",
    exercise: "Write a code snippet to print the string \"JAVA_OUTPUT_SUCCESS\" to the console.",
    initialCode: "public class Main {\n  public static void main(String[] args) {\n    \n  }\n}",
    expectedOutput: "JAVA_OUTPUT_SUCCESS"
  },
  {
    id: 3,
    title: "Java Variables",
    briefing: "Variables are containers for storing data. Types include String (text), int (integers), float (decimals), char (characters), and boolean (true/false).",
    blueprint: "public class Main {\n  public static void main(String[] args) {\n    String name = \"John\";\n    int myNum = 15;\n    System.out.println(\"Hello \" + name);\n  }\n}",
    exercise: "Create a variable named 'age' of type int, assign it the value 25, and print it.",
    initialCode: "public class Main {\n  public static void main(String[] args) {\n    // Create and print age variable\n    \n  }\n}",
    expectedOutput: "25"
  },
  {
    id: 4,
    title: "Java Data Types",
    briefing: "Data types are divided into Primitive (int, float, boolean, char) and Non-primitive (String, Arrays). Primitive types specify the size and type of variable values.",
    blueprint: "public class Main {\n  public static void main(String[] args) {\n    int myNum = 5;\n    float myFloat = 5.99f;\n    char myLetter = 'D';\n    boolean myBool = true;\n  }\n}",
    exercise: "Create a boolean variable named 'isJavaFun', set it to true, and print it.",
    initialCode: "public class Main {\n  public static void main(String[] args) {\n    \n  }\n}",
    expectedOutput: "true"
  },
  {
    id: 5,
    title: "Java Strings",
    briefing: "A String is an object containing characters. Useful methods include length(), toUpperCase(), and concatenation using the + operator.",
    blueprint: "public class Main {\n  public static void main(String[] args) {\n    String txt = \"Hello World\";\n    System.out.println(txt.length());\n    System.out.println(txt.toUpperCase());\n  }\n}",
    exercise: "Create a string variable 'status' with the value \"active\", print it in ALL CAPS using toUpperCase().",
    initialCode: "public class Main {\n  public static void main(String[] args) {\n    \n  }\n}",
    expectedOutput: "ACTIVE"
  },
  {
    id: 6,
    title: "Java If...Else",
    briefing: "Use if to execute code if a condition is true. Use else for the false case, and else if for a new condition.",
    blueprint: "public class Main {\n  public static void main(String[] args) {\n    int time = 20;\n    if (time < 18) {\n      System.out.println(\"Good day.\");\n    } else {\n      System.out.println(\"Good evening.\");\n    }\n  }\n}",
    exercise: "Write an if statement that prints \"Access Granted\" if the variable 'score' is 50 or higher.",
    initialCode: "public class Main {\n  public static void main(String[] args) {\n    int score = 75;\n    // Write if statement here\n    \n  }\n}",
    expectedOutput: "Access Granted"
  },
  {
    id: 7,
    title: "Java While Loop",
    briefing: "The while loop repeats a block of code as long as a specified condition is true.",
    blueprint: "public class Main {\n  public static void main(String[] args) {\n    int i = 0;\n    while (i < 5) {\n      System.out.println(i);\n      i++;\n    }\n  }\n}",
    exercise: "Create a while loop that prints the numbers 1, 2, and 3.",
    initialCode: "public class Main {\n  public static void main(String[] args) {\n    int i = 1;\n    \n  }\n}",
    expectedOutput: "3"
  }
];
