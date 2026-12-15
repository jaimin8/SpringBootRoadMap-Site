// Topics added in the sequence rebuild: Java basics from scratch, split topics,
// and portfolio/interview preparation. Same shape as topics in data.js.
const yt = (q) => ['YouTube: ' + q, 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q)]
const topic = (o) => ({ level: 'Core', mins: 60, resources: [], problems: [], interview: [], mistakes: [], ...o })

export const EXTRA_TOPICS = [
  topic({ id: 'java-basics-1', title: 'Program structure, variables & data types', level: 'Revision', mins: 75,
    what: 'How a Java program is structured: class, main method, statements, variables, primitive types (int, double, boolean, char), reference types, constants and naming rules.',
    why: 'Everything else is built on this. Since your Java syntax is rusty, rebuilding this base makes OOP and Spring code readable again.',
    subs: ['Class and main() method structure', 'Statements and semicolons; code blocks with { }', 'Variables: declaration, initialization, reassignment', 'Primitive types and their sizes/ranges', 'Reference types: String and objects (preview)', 'final constants', 'Naming conventions: camelCase, PascalCase, UPPER_CASE', 'Printing with println and printf formatting'],
    concepts: [['Primitive vs reference', 'Primitives (int, boolean) store the value directly. References (String, objects) store an address pointing to data in heap memory. This difference explains == vs equals later.'], ['Type safety', 'Java is strongly typed: an int variable cannot hold text. The compiler catches type mistakes before the program runs.'], ['Default values', 'Fields get defaults (0, false, null); local variables do not — you must initialize them before use.']],
    code: `public class Basics {
    public static void main(String[] args) {
        int age = 21;
        double price = 499.50;
        boolean isStudent = true;
        char grade = 'A';
        final double GST = 0.18;
        String name = "Jaimin";
        System.out.printf("%s, age %d, price %.2f%n", name, age, price);
    }
}`,
    mistakes: ['Using a local variable before initializing it', 'Confusing = (assignment) with == (comparison)', 'Storing money in double for real apps (use BigDecimal later)'],
    interview: [['int vs Integer?', 'int is a primitive; Integer is its wrapper object, needed in collections and when null is meaningful. Autoboxing converts between them.']],
    resources: [['dev.java language basics', 'https://dev.java/learn/language-basics/'], yt('java variables data types telusko')],
    task: 'Write a program storing your name, age, height, city and target salary in correctly typed variables and print a formatted intro.',
    problems: [
      { level: 'Easy', q: 'Swap two int variables without a third variable.', solution: 'a = a + b;\nb = a - b;\na = a - b;' },
      { level: 'Easy', q: 'Convert Celsius to Fahrenheit (double) and print with 1 decimal.', solution: 'double f = c * 9.0 / 5 + 32;\nSystem.out.printf("%.1f F%n", f);' }],
    quiz: { q: 'Which is NOT a primitive type?', options: ['int', 'boolean', 'String', 'char'], answer: 2, explain: 'String is a class (reference type), not a primitive.' } }),

  topic({ id: 'java-operators-input', title: 'Operators, type casting & user input', level: 'Revision', mins: 60,
    what: 'Arithmetic, relational and logical operators, increment/decrement, ternary operator, implicit/explicit casting, and reading input with Scanner.',
    why: 'Conditions, calculations and input handling appear in every program and every coding test.',
    subs: ['Arithmetic: + - * / % and integer division trap', 'Relational: == != < > <= >=', 'Logical: && || ! and short-circuit evaluation', 'Increment/decrement: ++x vs x++', 'Ternary operator condition ? a : b', 'Implicit casting (int → double) and explicit casting (double → int)', 'Scanner: nextInt, nextLine and the newline trap'],
    concepts: [['Integer division', '5 / 2 is 2 in Java when both are int. Use 5.0 / 2 for 2.5. This bug hides in percentage/average calculations.'], ['Short-circuit', 'In a && b, if a is false, b is not evaluated. Useful for null checks: user != null && user.isActive().'], ['Scanner newline trap', 'nextInt() leaves the Enter key in the buffer; the following nextLine() reads empty. Consume it with an extra nextLine().']],
    code: `import java.util.Scanner;

Scanner sc = new Scanner(System.in);
System.out.print("Enter age: ");
int age = sc.nextInt();
sc.nextLine(); // consume leftover newline
System.out.print("Enter name: ");
String name = sc.nextLine();
String status = age >= 18 ? "Adult" : "Minor";
System.out.println(name + " is " + status);`,
    mistakes: ['Expecting 5/2 to give 2.5', 'Comparing Strings with == instead of equals()', 'Scanner nextLine returning empty after nextInt'],
    interview: [['&& vs & ?', '&& short-circuits (skips right side when result is decided); & always evaluates both sides for booleans.']],
    resources: [['dev.java operators', 'https://dev.java/learn/language-basics/operators/'], yt('java operators scanner input telusko')],
    task: 'Bill calculator: read item price and quantity, add 18% GST, print total with formatting.',
    problems: [{ level: 'Easy', q: 'Check whether a number is even without using % 2 == 0 on negative numbers incorrectly — write isEven(n).', solution: 'static boolean isEven(int n) {\n  return n % 2 == 0; // works for negatives too: -4 % 2 == 0\n}' }],
    quiz: { q: 'What is 7 / 2 in Java (both int)?', options: ['3.5', '3', '4', 'Error'], answer: 1, explain: 'Integer division truncates: 7/2 = 3. Use 7.0/2 for 3.5.' } }),

  topic({ id: 'java-conditions-loops', title: 'Conditions & loops', level: 'Revision', mins: 90,
    what: 'if-else chains, switch (classic and expression), for/while/do-while loops, break/continue, nested loops and loop patterns.',
    why: 'Control flow is the skeleton of all logic — validation, business rules, DSA and interview coding.',
    subs: ['if, else-if, else chains', 'Nested conditions and guard clauses', 'switch statement and switch expression with ->', 'for loop: init, condition, update', 'while vs do-while (runs at least once)', 'break and continue', 'Nested loops and pattern printing', 'Infinite loop causes and how to avoid them'],
    concepts: [['Guard clause', 'Handle invalid cases first and return early; keeps main logic flat and readable instead of deeply nested.'], ['Loop choice', 'for when iterations are countable; while when condition-driven; do-while when body must run once (menus, input retry).']],
    code: `for (int i = 1; i <= 5; i++) {
    if (i == 3) continue;      // skip 3
    System.out.println(i);
}

String dayType = switch (day) {
    case "SAT", "SUN" -> "Weekend";
    default -> "Weekday";
};`,
    mistakes: ['Using = instead of == in conditions', 'Forgetting break in classic switch (fall-through)', 'Off-by-one errors: i <= length on arrays'],
    interview: [['while vs do-while?', 'while checks condition first (may run zero times); do-while runs body once before checking.']],
    resources: [['dev.java control flow', 'https://dev.java/learn/language-basics/control-flow-statements/'], yt('java loops if else switch telusko')],
    task: 'Print multiplication table, sum of 1..100, and a star triangle pattern using nested loops.',
    problems: [
      { level: 'Easy', q: 'Count digits in a number using a loop.', solution: 'int count = 0;\nwhile (n != 0) { n /= 10; count++; }' },
      { level: 'Medium', q: 'Print numbers 1..50, replacing multiples of 3 with Fizz, 5 with Buzz, both with FizzBuzz.', solution: 'for (int i = 1; i <= 50; i++) {\n  if (i % 15 == 0) System.out.println("FizzBuzz");\n  else if (i % 3 == 0) System.out.println("Fizz");\n  else if (i % 5 == 0) System.out.println("Buzz");\n  else System.out.println(i);\n}' }],
    quiz: { q: 'Which loop always executes at least once?', options: ['for', 'while', 'do-while', 'for-each'], answer: 2, explain: 'do-while checks the condition after the first run.' } }),

  topic({ id: 'java-methods', title: 'Methods & method overloading', level: 'Revision', mins: 75,
    what: 'Defining and calling methods, parameters vs arguments, return values, static methods, pass-by-value, varargs and overloading rules.',
    why: 'Spring code is methods calling methods across layers. Understanding parameters, returns and overloading is non-negotiable.',
    subs: ['Method signature: return type, name, parameters', 'Calling methods and using return values', 'void methods', 'static methods and calling without object', 'Pass-by-value: primitives copy, object references copy', 'Method overloading: same name, different parameters', 'Varargs: int... numbers', 'Recursion basics: base case + recursive call'],
    concepts: [['Pass-by-value', 'Java always passes a copy. For objects, the copy is the reference — you can modify the object, but reassigning the parameter does not affect the caller.'], ['Overloading resolution', 'Compiler picks the method by argument types/count at compile time. Changing only return type is not overloading.']],
    code: `static int add(int a, int b) { return a + b; }
static double add(double a, double b) { return a + b; } // overload

static int sum(int... nums) {
    int total = 0;
    for (int n : nums) total += n;
    return total;
}
// add(2, 3) -> 5 ; sum(1, 2, 3, 4) -> 10`,
    mistakes: ['Writing code after return (unreachable)', 'Thinking Java is pass-by-reference', 'Overloading by return type only — compile error'],
    interview: [['Overloading vs overriding?', 'Overloading: same class, different parameters, compile-time. Overriding: subclass redefines parent method, runtime.']],
    resources: [['dev.java methods', 'https://dev.java/learn/classes-objects/methods/'], yt('methods in java overloading telusko')],
    task: 'Utility class: isPrime, factorial (loop + recursion), max of varargs, reverse a number.',
    problems: [{ level: 'Medium', q: 'Recursive fibonacci with memoization using an array.', solution: 'static long fib(int n, long[] memo) {\n  if (n <= 1) return n;\n  if (memo[n] != 0) return memo[n];\n  return memo[n] = fib(n-1, memo) + fib(n-2, memo);\n}' }],
    quiz: { q: 'Java passes arguments by...', options: ['Reference', 'Value (copy)', 'Name', 'Pointer'], answer: 1, explain: 'Always pass-by-value; for objects the reference value is copied.' } }),

  topic({ id: 'java-arrays', title: 'Arrays', level: 'Revision', mins: 75,
    what: 'Declaring, initializing and traversing arrays, 2D arrays, Arrays utility class, searching, sorting basics and common array problems.',
    why: 'Arrays underlie collections and DSA. Interview coding rounds start here.',
    subs: ['Declaration and initialization: int[] a = {1,2,3}', 'Indexing from 0; length property', 'Traversing: index loop vs for-each', '2D arrays: rows, columns, nested traversal', 'Arrays.sort, Arrays.toString, Arrays.copyOf', 'Linear search and binary search idea', 'ArrayIndexOutOfBoundsException causes'],
    concepts: [['Fixed size', 'Array size is fixed at creation. When size must grow, use ArrayList (Collections phase).'], ['Reference semantics', 'Assigning one array to another copies the reference — both point to same data. Use Arrays.copyOf for a real copy.']],
    code: `int[] marks = {78, 92, 65, 88};
int max = marks[0];
for (int m : marks) if (m > max) max = m;
System.out.println("Max: " + max);
System.out.println(java.util.Arrays.toString(marks));`,
    mistakes: ['Accessing a[a.length] (valid indexes: 0 to length-1)', 'Comparing arrays with == or equals (use Arrays.equals)'],
    interview: [['Array vs ArrayList?', 'Array: fixed size, primitives allowed, faster. ArrayList: dynamic, objects only, rich API.']],
    resources: [['dev.java arrays', 'https://dev.java/learn/language-basics/arrays/'], yt('arrays in java telusko')],
    task: 'Find max, min, average, second largest, and reverse an array in place.',
    problems: [
      { level: 'Easy', q: 'Sum and average of an int array.', solution: 'int sum = 0;\nfor (int n : a) sum += n;\ndouble avg = (double) sum / a.length;' },
      { level: 'Medium', q: 'Move all zeros to the end keeping order.', solution: 'int pos = 0;\nfor (int n : a) if (n != 0) a[pos++] = n;\nwhile (pos < a.length) a[pos++] = 0;' }],
    quiz: { q: 'Last valid index of array length 5?', options: ['5', '4', '0', 'Depends'], answer: 1, explain: 'Indexes run 0..length-1, so 4.' } }),

  topic({ id: 'java-strings', title: 'Strings & StringBuilder', level: 'Revision', mins: 90,
    what: 'String immutability and pool, essential methods, equals vs ==, concatenation cost, StringBuilder/StringBuffer, and common string problems.',
    why: 'Strings are everywhere: names, emails, JSON, queries. Immutability and equals are classic interview traps.',
    subs: ['Creating strings; string pool idea', 'Immutability: methods return new strings', 'length, charAt, substring, indexOf, contains', 'toUpperCase/toLowerCase, trim, replace, split', 'equals vs == ; equalsIgnoreCase', 'StringBuilder for loops and building text', 'Converting: String.valueOf, Integer.parseInt', 'char array conversion: toCharArray'],
    concepts: [['Immutability', 'A String never changes; "modifying" creates a new object. Safe for sharing/caching, but concatenation in loops is wasteful — use StringBuilder.'], ['equals vs ==', '== compares references (same object?); equals compares content. Always equals for string values.']],
    code: `String s = "  Spring Boot  ";
System.out.println(s.trim().toUpperCase()); // SPRING BOOT

StringBuilder sb = new StringBuilder();
for (int i = 1; i <= 3; i++) sb.append("item").append(i).append(" ");
System.out.println(sb.toString().trim());`,
    mistakes: ['Comparing strings with ==', 'Concatenating in a big loop with + (O(n²))', 'Forgetting strings are immutable: s.toUpperCase(); without assignment does nothing'],
    interview: [['Why is String immutable?', 'Security (class loading, credentials), thread safety, string pool caching, and reliable hashCode for map keys.']],
    resources: [['dev.java strings', 'https://dev.java/learn/api/strings/'], yt('string in java stringbuilder telusko')],
    task: 'Reverse a string, check palindrome, count vowels, extract domain from an email.',
    problems: [
      { level: 'Easy', q: 'Count occurrences of a character in a string.', solution: 'long count = s.chars().filter(c -> c == target).count();' },
      { level: 'Medium', q: 'Check if two strings are anagrams.', solution: 'char[] a = s1.toCharArray(), b = s2.toCharArray();\nArrays.sort(a); Arrays.sort(b);\nboolean ok = Arrays.equals(a, b);' }],
    quiz: { q: 'Correct way to compare string content?', options: ['==', 'equals()', '=', 'compareTo only'], answer: 1, explain: 'equals() compares characters; == compares references.' } }),

  topic({ id: 'classes-objects', title: 'Classes, objects & constructors', level: 'Revision', mins: 90,
    what: 'Class as blueprint, creating objects with new, fields and methods, constructors (default, parameterized, chaining), this keyword, static members and object references.',
    why: 'This is the entry to OOP. Spring beans are objects; entities, DTOs and services are all classes you design.',
    subs: ['Class vs object with real examples', 'Fields (state) and methods (behaviour)', 'Creating objects with new; reference variables', 'Constructors: purpose and rules', 'Default constructor and when Java provides it', 'Parameterized constructors and this.field = field', 'Constructor chaining with this(...)', 'static fields/methods vs instance members', 'toString() override for readable printing'],
    concepts: [['Reference variable', 'Student s = new Student(); — s holds a reference to the object in heap. Two references can point to one object.'], ['Constructor', 'Runs once at object creation to initialize state. No return type, name matches class. If you write any constructor, Java stops providing the default one.'], ['static', 'Belongs to the class, shared by all objects: counters, utility methods, constants. Access via ClassName.member.']],
    code: `class Student {
    String name;
    int marks;
    static int totalStudents = 0;

    Student(String name, int marks) {
        this.name = name;
        this.marks = marks;
        totalStudents++;
    }
    void display() {
        System.out.println(name + " scored " + marks);
    }
}
Student s1 = new Student("Jaimin", 92);
s1.display();`,
    mistakes: ['Calling instance methods from static context without an object', 'Shadowing fields without this (name = name does nothing useful)', 'Expecting default constructor after writing a parameterized one'],
    interview: [['Constructor vs method?', 'Constructor initializes objects, has class name, no return type, called automatically with new. Methods perform actions and are called explicitly.']],
    resources: [['dev.java classes & objects', 'https://dev.java/learn/classes-objects/'], yt('class object constructor java telusko')],
    task: 'Product class with constructor, display(), discount method, and a static counter of products created.',
    problems: [{ level: 'Easy', q: 'Rectangle class: length, width, area() and perimeter() methods.', solution: 'class Rectangle {\n  double length, width;\n  Rectangle(double l, double w) { length = l; width = w; }\n  double area() { return length * width; }\n  double perimeter() { return 2 * (length + width); }\n}' }],
    quiz: { q: 'When does Java provide a default constructor?', options: ['Always', 'Only if no constructor is written', 'Never', 'Only for public classes'], answer: 1, explain: 'Writing any constructor removes the automatic default one.' } }),

  topic({ id: 'collections-set-map', title: 'Collections II: Set, Map, equals & hashCode', level: 'Revision', mins: 90,
    what: 'HashSet/LinkedHashSet/TreeSet, HashMap/TreeMap/LinkedHashMap, how hashing works, the equals-hashCode contract, and choosing the right collection.',
    why: 'Maps and sets solve counting, deduplication and lookup problems daily — and HashMap internals are a favourite interview topic.',
    subs: ['Set: no duplicates; HashSet vs LinkedHashSet vs TreeSet', 'Map: key-value pairs; put, get, containsKey, entrySet', 'HashMap internals: hashCode → bucket → equals', 'equals() and hashCode() contract', 'Iterating maps: keySet, values, entrySet', 'merge, getOrDefault, computeIfAbsent', 'Choosing List vs Set vs Map for a problem'],
    concepts: [['Hashing', 'hashCode() decides the bucket; equals() confirms identity inside the bucket. Equal objects must have equal hashCodes, or maps/sets break silently.'], ['TreeMap/TreeSet', 'Sorted by natural order or Comparator; keys must be Comparable or a comparator supplied. Slower than hash versions but ordered.']],
    code: `Map<String, Integer> freq = new HashMap<>();
for (String word : text.split(" ")) {
    freq.merge(word, 1, Integer::sum);
}
freq.forEach((word, count) ->
    System.out.println(word + " -> " + count));`,
    mistakes: ['Overriding equals without hashCode', 'Using mutable objects as map keys', 'Expecting HashMap to keep insertion order (use LinkedHashMap)'],
    interview: [['How does HashMap work?', 'hashCode of key selects a bucket; entries in bucket compared with equals; collisions form a list/tree. Resizes when load factor exceeded.']],
    resources: [['dev.java collections', 'https://dev.java/learn/api/collections-framework/'], yt('hashmap hashset java telusko equals hashcode')],
    task: 'Word frequency counter + remove duplicate names keeping order + phonebook lookup.',
    problems: [
      { level: 'Easy', q: 'Find duplicates in a list using a Set.', solution: 'Set<Integer> seen = new HashSet<>();\nfor (int n : list)\n  if (!seen.add(n)) System.out.println("Duplicate: " + n);' },
      { level: 'Hard', q: 'Group anagrams from a list of words.', solution: 'Map<String, List<String>> groups = new HashMap<>();\nfor (String w : words) {\n  char[] c = w.toCharArray(); Arrays.sort(c);\n  groups.computeIfAbsent(new String(c), k -> new ArrayList<>()).add(w);\n}' }],
    quiz: { q: 'Which keeps insertion order and no duplicates?', options: ['HashSet', 'LinkedHashSet', 'TreeSet', 'ArrayList'], answer: 1, explain: 'LinkedHashSet: set semantics + insertion order.' } }),

  topic({ id: 'jdbc', title: 'JDBC: talking to a database from Java', mins: 75,
    what: 'JDBC API steps: driver, Connection, PreparedStatement, ResultSet, closing resources, and why Spring/JPA abstracts this boilerplate away.',
    why: 'JPA sits on top of JDBC. Seeing the raw version once makes connection pools, transactions and PreparedStatement security click.',
    subs: ['JDBC architecture: DriverManager, Connection, Statement, ResultSet', 'Connection URL, username, password', 'PreparedStatement with ? parameters', 'executeQuery vs executeUpdate', 'Reading ResultSet rows and columns', 'try-with-resources closing order', 'SQL injection and why PreparedStatement prevents it', 'What Spring JdbcTemplate/JPA removes'],
    concepts: [['PreparedStatement', 'SQL is precompiled with placeholders; user input is bound as data, never parsed as SQL — injection-safe and faster for repeats.'], ['Connection pooling', 'Opening connections is expensive; pools (HikariCP in Boot) reuse them. Raw JDBC code opening per-request connections does not scale.']],
    code: `String sql = "SELECT id, name FROM users WHERE email = ?";
try (Connection c = DriverManager.getConnection(url, user, pass);
     PreparedStatement ps = c.prepareStatement(sql)) {
    ps.setString(1, email);
    try (ResultSet rs = ps.executeQuery()) {
        while (rs.next()) {
            System.out.println(rs.getLong("id") + " " + rs.getString("name"));
        }
    }
}`,
    mistakes: ['Concatenating user input into SQL strings', 'Not closing connections (leaks exhaust the pool)', 'Catching SQLException and continuing silently'],
    interview: [['Statement vs PreparedStatement?', 'PreparedStatement precompiles SQL, binds parameters safely, prevents injection; Statement concatenates strings and is unsafe/slower.']],
    resources: [['JDBC basics tutorial', 'https://docs.oracle.com/javase/tutorial/jdbc/basics/'], yt('jdbc tutorial telusko preparedstatement')],
    task: 'JDBC CRUD program on MySQL/H2: insert, select, update, delete users. Count the boilerplate lines — that is what JPA saves.',
    problems: [{ level: 'Medium', q: 'Insert a user and print the generated ID.', solution: 'PreparedStatement ps = c.prepareStatement(sql,\n    Statement.RETURN_GENERATED_KEYS);\nps.executeUpdate();\nResultSet keys = ps.getGeneratedKeys();\nif (keys.next()) System.out.println(keys.getLong(1));' }],
    quiz: { q: 'PreparedStatement mainly protects against...', options: ['Deadlock', 'SQL injection', 'Memory leaks', 'NullPointer'], answer: 1, explain: 'Bound parameters are never parsed as SQL.' } }),

  topic({ id: 'portfolio-projects', title: 'Building portfolio projects that get shortlisted', level: 'Career', mins: 90,
    what: 'How to turn learning projects into job proof: scope, README, architecture, live deployment, GitHub hygiene and explaining decisions.',
    why: 'Recruiters shortlist evidence, not course certificates. Your projects must look like real work, not tutorial copies.',
    subs: ['Pick projects with real features: auth, roles, pagination, validation', 'README: problem, features, tech, architecture, endpoints, screenshots, live link', 'Clean commits with meaningful messages', 'Layered package structure visible on GitHub', 'Tests and CI badge', 'Docker + live deployment link', 'Honest scope: never claim features you cannot explain', 'Project explanation in 2 minutes: problem → design → challenges → result'],
    concepts: [['Evidence over claims', 'A live API with Swagger, tests and a clear README proves more than listing "Spring Boot" on a resume.'], ['Explainability rule', 'Every line in your project should be explainable by you. If you cannot explain it, simplify it or learn it before interviews.']],
    code: `# README structure
## Blog API
REST API with JWT auth, roles, posts, comments, tags.
Live: https://...  Swagger: https://.../swagger-ui.html
## Tech: Java 21, Spring Boot 3, PostgreSQL, Docker
## Run: docker compose up
## Architecture: Controller -> Service -> Repository
## Key decisions: DTOs, global errors, JOIN FETCH for N+1`,
    mistakes: ['Pushing projects with no README', 'Committing passwords/.env to GitHub', 'Copying a tutorial project word-for-word with no changes'],
    interview: [['Tell me about your project.', 'Problem, users, features, architecture layers, one hard bug (N+1, JWT filter) and how you fixed it, what you would improve next.']],
    resources: [['GitHub profile README guide', 'https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile'], yt('developer portfolio projects github readme tips')],
    task: 'Polish one project: README with screenshots + live link, remove secrets, add tests badge.',
    problems: [{ level: 'Easy', q: 'Write a 4-line project summary for your resume.', solution: 'Blog REST API — Java 21, Spring Boot 3, PostgreSQL.\nJWT auth with role-based access, DTO validation, global error handling.\nFixed N+1 queries with JOIN FETCH; 85% service test coverage.\nDockerized and deployed with Swagger docs.' }],
    quiz: { q: 'Strongest portfolio signal?', options: ['Many half projects', 'One complete deployed project with tests + README', 'Certificates only', 'Tutorial screenshots'], answer: 1, explain: 'Depth and completeness beat quantity.' } }),

  topic({ id: 'interview-prep', title: 'Interview preparation: Java, Spring, SQL', level: 'Career', mins: 120,
    what: 'Structured revision: core Java questions, Spring Boot questions, SQL queries, coding rounds, and explaining your projects under pressure.',
    why: 'Knowing and answering are different skills. This phase converts knowledge into offers.',
    subs: ['Java: OOP, collections, streams, exceptions, multithreading basics', 'Spring: IoC/DI, beans, auto-configuration, REST, JPA, transactions, security/JWT', 'SQL: joins, group by, indexes, normalization, query writing', 'Coding: arrays, strings, hashmap problems in Java', 'Project deep-dive questions on your own code', 'HR: tell me about yourself, why Java full stack, relocation', 'Mock interviews out loud; record and review', 'One DSA problem daily to stay sharp'],
    concepts: [['Answer structure', 'Definition → why it exists → small example → where you used it in your project. That last part separates you from memorized answers.'], ['Honest depth', 'Say "I have used X in my project; Y I know conceptually" instead of bluffing. Interviewers test claims quickly.']],
    code: `// Answer template example:
// Q: What is dependency injection?
// A: Spring creates objects and supplies dependencies instead of
//    classes using new. In my Blog API, UserController receives
//    UserService via constructor, which made unit testing with
//    Mockito easy and kept layers loosely coupled.`,
    mistakes: ['Only watching interview videos without speaking answers', 'Memorizing definitions with no project example', 'Ignoring SQL and coding rounds while focusing only on Spring'],
    interview: [['Why should we hire you as a fresher/junior?', 'Evidence: deployed Spring Boot project with auth/tests, Java + React full-stack combination, daily learning consistency, and honest communication.']],
    resources: [['Spring interview questions', 'https://www.baeldung.com/spring-interview-questions'], yt('spring boot interview questions telusko java interview')],
    task: 'Record yourself answering 10 questions from this roadmap out loud; note where you got stuck and revise those topics.',
    problems: [{ level: 'Medium', q: 'Write SQL: second highest salary from employees.', solution: 'SELECT MAX(salary) FROM employees\nWHERE salary < (SELECT MAX(salary) FROM employees);' }],
    quiz: { q: 'Best interview answer structure?', options: ['Definition only', 'Definition + why + example + your project usage', 'Long theory', 'One word'], answer: 1, explain: 'It proves understanding and real experience.' } }),
]
