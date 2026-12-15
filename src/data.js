// Spring Boot Quest — learning content.
// Edit freely: add topics to a phase and the app picks them up automatically.
// XP is computed from sub-topics, problems and quizzes, so you never set it by hand.

const yt = (q) => ['YouTube: ' + q, 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q)]
const topic = (o) => ({ level: 'Core', mins: 60, resources: [], problems: [], interview: [], mistakes: [], ...o })

export const LEVELS = [
  { name: 'Beginner', xp: 0, icon: '🌱' },
  { name: 'Coder', xp: 600, icon: '💻' },
  { name: 'Developer', xp: 1800, icon: '🛠️' },
  { name: 'Backend Pro', xp: 3800, icon: '🚀' },
  { name: 'Spring Master', xp: 6200, icon: '👑' },
]

export const PHASES = [
{
  id: 'p0', icon: '🧭', title: 'Phase 0 · Prerequisites', weeks: 'Week 1', color: '#38bdf8',
  tagline: 'Set up your tools once, properly. Everything later assumes this base.',
  boss: [
    { q: 'What does Maven/Gradle mainly do for a Spring Boot project?', options: ['Runs the database', 'Manages dependencies and builds the app', 'Designs the UI', 'Hosts the app'], answer: 1, explain: 'Build tools download libraries (dependencies), compile, test and package your app into a jar.' },
    { q: 'Which HTTP method is normally used to create a new resource?', options: ['GET', 'DELETE', 'POST', 'HEAD'], answer: 2, explain: 'POST creates. GET reads, PUT/PATCH update, DELETE removes.' },
    { q: 'In SQL, which clause filters rows after grouping?', options: ['WHERE', 'HAVING', 'ORDER BY', 'LIMIT'], answer: 1, explain: 'WHERE filters before grouping, HAVING filters groups after GROUP BY.' },
  ],
  topics: [
    topic({ id: 'setup', title: 'JDK, IDE & first run', level: 'Setup', mins: 45,
      what: 'Install Java 17 or 21 (LTS), IntelliJ IDEA Community or VS Code with Java extensions, and run a plain Java program from terminal and IDE.',
      why: 'Spring Boot 3 needs Java 17+. Half of beginner pain is a broken setup, so fix it first and learn to check versions yourself.',
      subs: ['Install JDK 21 (Temurin/Adoptium) and set JAVA_HOME', 'java -version and javac -version both work', 'IntelliJ IDEA Community installed (or VS Code + Extension Pack for Java)', 'Write, compile and run Hello.java from terminal', 'Run the same program with the IDE run button', 'Know where JDK, project and output folders live'],
      concepts: [['JDK vs JRE vs JVM', 'JDK = tools to develop (compiler + runtime). JVM runs bytecode. Modern JDK includes everything; you only install the JDK.'], ['LTS versions', '17 and 21 are Long-Term Support. Companies use LTS. Avoid odd versions like 20/22 for projects.'], ['JAVA_HOME & PATH', 'JAVA_HOME points to the JDK folder; PATH lets the terminal find java/javac. Most "command not found" issues are PATH issues.']],
      code: `// Hello.java
public class Hello {
    public static void main(String[] args) {
        System.out.println("Java is alive");
    }
}
// terminal:
// javac Hello.java   -> creates Hello.class
// java Hello         -> runs it`,
      mistakes: ['Installing only a JRE, then javac is missing', 'Two JDKs installed and the terminal picks the old one — check java -version', 'File name not matching the public class name'],
      interview: [['Which Java version do you use and why?', 'Java 21 LTS: supported for years, required by Spring Boot 3.x (17+), and gives records, pattern matching and virtual threads.']],
      resources: [['dev.java — official Java learning', 'https://dev.java/learn/'], yt('telusko java installation jdk setup')],
      task: 'Install JDK 21, run Hello from terminal and IDE, and screenshot java -version for your notes.',
      problems: [{ level: 'Easy', q: 'Print your name, city and target role on three lines using one main method.', solution: 'public class Intro {\n  public static void main(String[] args) {\n    System.out.println("Jaimin");\n    System.out.println("Bhavnagar");\n    System.out.println("Java Full Stack Developer");\n  }\n}' }],
      quiz: { q: 'Minimum Java version for Spring Boot 3.x?', options: ['8', '11', '17', '21 only'], answer: 2, explain: 'Spring Boot 3 requires Java 17 or higher. 21 is a great choice.' } }),

    topic({ id: 'git', title: 'Git & GitHub workflow', level: 'Setup', mins: 60,
      what: 'Daily Git: init, add, commit, branch, merge, push, pull, .gitignore, and reading git status/diff without fear.',
      why: 'Every job expects Git from day one, and your GitHub is your proof of work. Commit your quest projects daily.',
      subs: ['git init, status, add, commit with clear messages', '.gitignore for Java (target/, .idea/, *.class)', 'Branch, switch, merge; resolve a simple conflict', 'Create GitHub repo and push', 'Clone, pull, and undo: restore, reset --soft', 'README basics: what, how to run, tech used'],
      concepts: [['Commit', 'A snapshot with a message. Small commits = easy to understand and undo.'], ['Branch', 'A parallel line of work. main stays working; features live on branches.'], ['Remote', 'GitHub copy of your repo. push uploads commits, pull downloads them.']],
      code: `git init
git add .
git commit -m "feat: add todo entity and repository"
git branch feature/security
git switch feature/security
git push -u origin feature/security`,
      mistakes: ['Committing target/ and IDE files — use .gitignore from the start', 'One giant commit after 3 days of work', 'Commit messages like "update" / "final" / "asdf"'],
      interview: [['git merge vs rebase?', 'Merge keeps history and adds a merge commit; rebase rewrites commits onto another branch for a linear history. Never rebase shared branches.']],
      resources: [['GitHub Skills', 'https://skills.github.com/'], yt('git and github full course telusko')],
      task: 'Push a repo named spring-boot-quest-progress with a README and one commit per study day this week.',
      problems: [{ level: 'Easy', q: 'You committed a file by mistake but have not pushed. Undo the commit but keep the changes.', solution: 'git reset --soft HEAD~1\n# commit removed, changes stay staged' }],
      quiz: { q: 'Which file tells Git what to ignore?', options: ['.gitconfig', '.gitignore', 'pom.xml', 'README.md'], answer: 1, explain: '.gitignore lists patterns like target/ that Git should never track.' } }),

    topic({ id: 'maven', title: 'Maven (and Gradle awareness)', mins: 60,
      what: 'pom.xml structure, dependencies, starters as dependencies, lifecycle goals (compile, test, package), and the local .m2 repository.',
      why: 'Every Spring Boot project you open at a job uses Maven or Gradle. Reading pom.xml is a daily skill.',
      subs: ['Read a pom.xml: parent, dependencies, plugins, properties', 'Add a dependency and reload the project', 'mvn clean package and run the jar with java -jar', 'Understand dependency scope: compile, test, runtime', 'Know Gradle basics: build.gradle, dependencies block', 'Fix a dependency version conflict using mvn dependency:tree'],
      concepts: [['Dependency', 'A library your project uses. Maven downloads it and its own dependencies (transitive).'], ['Spring Boot parent', 'spring-boot-starter-parent manages versions so you rarely specify them.'], ['Lifecycle', 'validate → compile → test → package → verify → install. Running package runs all earlier phases.']],
      code: `<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
</dependency>
<!-- no version needed: the Boot parent manages it -->`,
      mistakes: ['Adding versions manually and creating conflicts', 'Editing pom.xml but not reloading in the IDE', 'Deleting .m2 in panic instead of reading the error'],
      interview: [['What is a transitive dependency?', 'A dependency of your dependency, pulled in automatically. mvn dependency:tree shows the full tree.']],
      resources: [['Maven in 5 minutes', 'https://maven.apache.org/guides/getting-started/maven-in-five-minutes.html'], yt('maven tutorial telusko')],
      task: 'Generate a Boot project, run mvn dependency:tree, and find 3 transitive dependencies of starter-web.',
      problems: [{ level: 'Medium', q: 'Your app fails with NoClassDefFoundError after adding a library with test scope. Why?', solution: 'test scope means the library exists only during tests, not at runtime. Change scope to compile (default) or runtime.' }],
      quiz: { q: 'Which command builds the jar and runs tests?', options: ['mvn compile', 'mvn clean package', 'mvn dependency:tree', 'mvn install:file'], answer: 1, explain: 'package compiles, tests and creates the jar in target/.' } }),

    topic({ id: 'sql', title: 'SQL basics you actually need', level: 'Revision', mins: 90,
      what: 'Tables, primary/foreign keys, SELECT with WHERE, JOINs, GROUP BY/HAVING, indexes, normalization to 3NF, and transactions in plain SQL.',
      why: 'JPA hides SQL until it does not. Interviews and debugging both need real SQL understanding.',
      subs: ['CREATE TABLE with PK, FK, UNIQUE, NOT NULL', 'SELECT, WHERE, ORDER BY, LIMIT, LIKE, IN, BETWEEN', 'INNER vs LEFT JOIN with a real example', 'GROUP BY + COUNT/SUM + HAVING', 'Index: what it speeds up and what it costs', 'Normalization 1NF–3NF in simple words', 'UPDATE/DELETE with WHERE (and the danger without it)'],
      concepts: [['Primary key', 'Uniquely identifies a row. Foreign key points to another table\'s PK and enforces relationships.'], ['Join', 'Combines rows from tables using a related column. LEFT JOIN keeps all left rows even without a match.'], ['Index', 'A lookup structure (B-tree) that makes searches fast but writes slightly slower. Index columns you filter/join on.']],
      code: `SELECT u.name, COUNT(o.id) AS orders
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
GROUP BY u.name
HAVING COUNT(o.id) > 2
ORDER BY orders DESC;`,
      mistakes: ['SELECT * in production code', 'Forgetting WHERE on UPDATE/DELETE', 'Joining without ON and creating a cartesian product'],
      interview: [['WHERE vs HAVING?', 'WHERE filters rows before grouping; HAVING filters groups after GROUP BY and can use aggregates.'], ['What is normalization?', 'Organizing tables to remove duplication: each fact stored once, related by keys. 3NF is the usual target.']],
      resources: [['SQLBolt interactive lessons', 'https://sqlbolt.com/'], yt('sql full course telusko mysql')],
      task: 'Design users/orders/products tables on paper, write 8 queries: joins, group by, top-5, users with no orders.',
      problems: [
        { level: 'Easy', q: 'Find employees earning more than 50000, sorted by salary descending.', solution: 'SELECT * FROM employees\nWHERE salary > 50000\nORDER BY salary DESC;' },
        { level: 'Medium', q: 'Find departments with more than 5 employees.', solution: 'SELECT dept, COUNT(*) AS total\nFROM employees\nGROUP BY dept\nHAVING COUNT(*) > 5;' }],
      quiz: { q: 'Which join returns all rows from the left table?', options: ['INNER JOIN', 'LEFT JOIN', 'CROSS JOIN', 'SELF JOIN'], answer: 1, explain: 'LEFT JOIN keeps every left row; unmatched right columns become NULL.' } }),

    topic({ id: 'http', title: 'HTTP & REST basics', mins: 60,
      what: 'Request/response anatomy, methods, status codes, headers, JSON, statelessness, and what makes an API RESTful.',
      why: 'You already consumed APIs from React. Now you build them — this mental model prevents most beginner API mistakes.',
      subs: ['Request line, headers, body; response status, headers, body', 'GET/POST/PUT/PATCH/DELETE and idempotency', 'Status codes: 200, 201, 204, 400, 401, 403, 404, 409, 500', 'JSON structure and Content-Type', 'Path params vs query params vs body', 'Stateless: every request carries its own auth (token)'],
      concepts: [['Idempotent', 'Repeating the request has the same effect. GET/PUT/DELETE are idempotent; POST usually is not.'], ['401 vs 403', '401 = not authenticated (who are you?). 403 = authenticated but not allowed.'], ['REST resource', 'Nouns in URLs (/users/5/orders), verbs are HTTP methods. No /getUsers, /deleteUserById.']],
      code: `POST /api/users HTTP/1.1
Content-Type: application/json
Authorization: Bearer <token>

{ "name": "Jaimin", "email": "j@example.com" }

-> 201 Created
{ "id": 7, "name": "Jaimin" }`,
      mistakes: ['Returning 200 for every error with an error message inside', 'Using GET to delete or update data', 'Putting passwords/tokens in query params (they get logged)'],
      interview: [['PUT vs PATCH?', 'PUT replaces the whole resource; PATCH updates selected fields.']],
      resources: [['MDN HTTP overview', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview'], yt('rest api explained http methods status codes')],
      task: 'Using Postman or Thunder Client, call a public API (jsonplaceholder) with GET/POST and note status + headers.',
      problems: [{ level: 'Easy', q: 'Design URLs + methods for a blog: list posts, get one, create, update title only, delete.', solution: 'GET /api/posts\nGET /api/posts/{id}\nPOST /api/posts\nPATCH /api/posts/{id}\nDELETE /api/posts/{id}' }],
      quiz: { q: 'Correct status after successfully creating a user?', options: ['200', '201', '204', '302'], answer: 1, explain: '201 Created. 204 is success with no body, common for DELETE.' } }),
  ],
},
{
  id: 'p1', icon: '☕', title: 'Phase 1 · Core Java Revision', weeks: 'Weeks 2–3', color: '#f59e0b',
  tagline: 'You know the syntax from your diploma — this phase makes it interview- and Spring-ready again. Code every topic cold.',
  boss: [
    { q: 'Which collection allows duplicates and keeps insertion order?', options: ['HashSet', 'ArrayList', 'HashMap', 'TreeSet'], answer: 1, explain: 'List implementations like ArrayList keep order and allow duplicates.' },
    { q: 'What does a lambda expression need?', options: ['An abstract class', 'A functional interface (one abstract method)', 'A thread', 'An annotation'], answer: 1, explain: 'Lambdas implement functional interfaces like Runnable, Comparator, Predicate.' },
    { q: 'Checked vs unchecked exceptions?', options: ['Checked must be handled/declared; unchecked need not', 'Unchecked must be declared', 'Both are compile errors', 'No difference'], answer: 0, explain: 'Checked (IOException) force handling. Unchecked (NullPointerException) are runtime.' },
  ],
  topics: [
    topic({ id: 'oop', title: 'OOP: the 4 pillars, properly', level: 'Revision', mins: 90,
      what: 'Encapsulation, inheritance, polymorphism (compile-time and runtime), abstraction — with examples you can explain out loud.',
      why: 'Spring is OOP at scale: interfaces, overriding, and hiding implementation behind abstractions everywhere.',
      subs: ['Class vs object; fields, methods, constructors, this/super', 'Encapsulation: private fields + getters/setters, why it matters', 'Inheritance: extends, method overriding, @Override', 'Polymorphism: overloading vs overriding; dynamic dispatch', 'Abstraction: abstract class vs interface (preview)', 'final, static, and access modifiers table'],
      concepts: [['Encapsulation', 'Hide internal state, expose behaviour. Fields private; validation lives in setters/constructors.'], ['Runtime polymorphism', 'Parent reference, child object: the overridden method of the actual object runs. This is how Spring swaps implementations.'], ['Composition over inheritance', 'Prefer has-a over is-a for flexibility. Spring DI is composition done for you.']],
      code: `class Animal { void sound() { System.out.println("..."); } }
class Dog extends Animal {
    @Override void sound() { System.out.println("Woof"); }
}
Animal a = new Dog();
a.sound(); // Woof — runtime polymorphism`,
      mistakes: ['Making every field public', 'Deep inheritance chains instead of composition', 'Confusing overloading (same name, different params) with overriding'],
      interview: [['Overloading vs overriding?', 'Overloading: same class, different parameters, compile-time. Overriding: subclass redefines parent method, runtime.'], ['Why encapsulation?', 'Protects invariants, lets internals change without breaking callers, centralizes validation.']],
      resources: [['dev.java OOP', 'https://dev.java/learn/oop/'], yt('telusko oop java encapsulation inheritance polymorphism')],
      task: 'Build a small BankAccount class: private balance, deposit/withdraw with validation, SavingsAccount overriding interest().',
      problems: [
        { level: 'Easy', q: 'Create a Student class with private marks; setter rejects values outside 0–100.', solution: 'class Student {\n  private int marks;\n  void setMarks(int m) {\n    if (m < 0 || m > 100) throw new IllegalArgumentException("0-100 only");\n    this.marks = m;\n  }\n  int getMarks() { return marks; }\n}' },
        { level: 'Medium', q: 'Shape abstract class with area(); Circle and Rectangle implement it; print total area of a List<Shape>.', solution: 'abstract class Shape { abstract double area(); }\nclass Circle extends Shape {\n  double r; Circle(double r){this.r=r;}\n  double area(){ return Math.PI*r*r; }\n}\n// total: shapes.stream().mapToDouble(Shape::area).sum()' }],
      quiz: { q: 'Which keyword stops a class from being extended?', options: ['static', 'final', 'abstract', 'private'], answer: 1, explain: 'final class cannot be subclassed; final method cannot be overridden.' } }),

    topic({ id: 'interfaces', title: 'Interfaces & abstract classes', level: 'Revision', mins: 75,
      what: 'Interface as contract, default/static methods, multiple interface implementation, functional interfaces, and when to choose abstract class.',
      why: 'Spring programming is interface-first: repositories, services and proxies all rely on interfaces.',
      subs: ['Interface: public abstract methods, constants', 'implements multiple interfaces; extends one class', 'default and static methods in interfaces (Java 8+)', 'Abstract class: shared state + partial implementation', 'Functional interface + @FunctionalInterface', 'Program to interface: List x = new ArrayList<>()'],
      concepts: [['Contract', 'Interface says what, class says how. Callers depend on the contract, not the implementation.'], ['Diamond problem', 'Java avoids multiple class inheritance; interfaces with default methods resolve conflicts by forcing override.']],
      code: `interface PaymentService { void pay(double amount); }
class UpiPayment implements PaymentService {
    public void pay(double amount) { System.out.println("UPI: " + amount); }
}
PaymentService p = new UpiPayment(); // depend on interface
p.pay(499);`,
      mistakes: ['Declaring variables as concrete class type everywhere', 'Using abstract class when no shared state exists'],
      interview: [['Interface vs abstract class?', 'Interface: pure contract, multiple allowed, no instance state. Abstract class: shared code/state, single inheritance.']],
      resources: [['dev.java interfaces', 'https://dev.java/learn/oop/interfaces/'], yt('interface vs abstract class java telusko')],
      task: 'Refactor BankAccount: extract an Account interface, implement Savings and Current versions.',
      problems: [{ level: 'Medium', q: 'Create a Drawable interface with draw() and a default describe(). Implement in Circle.', solution: 'interface Drawable {\n  void draw();\n  default void describe(){ System.out.println("I can be drawn"); }\n}\nclass Circle implements Drawable {\n  public void draw(){ System.out.println("Drawing circle"); }\n}' }],
      quiz: { q: 'How many interfaces can a class implement?', options: ['One', 'Two', 'Many', 'None'], answer: 2, explain: 'Many interfaces, but only one class can be extended.' } }),

    topic({ id: 'exceptions', title: 'Exception handling', level: 'Revision', mins: 75,
      what: 'try/catch/finally, throw vs throws, checked vs unchecked, custom exceptions, try-with-resources.',
      why: 'Clean exception handling becomes your API error responses in Phase 4 (@ControllerAdvice).',
      subs: ['Throwable hierarchy: Error vs Exception vs RuntimeException', 'try-catch-finally and multi-catch', 'throw (actually throw) vs throws (declare)', 'Custom exception class with message + cause', 'try-with-resources for files/connections', 'Never swallow exceptions silently'],
      concepts: [['Checked', 'Compiler forces handling (IOException, SQLException). Use for recoverable external failures.'], ['Unchecked', 'RuntimeException family: bugs and invalid input (NullPointer, IllegalArgument). Spring prefers unchecked.']],
      code: `class InsufficientBalanceException extends RuntimeException {
    InsufficientBalanceException(String msg) { super(msg); }
}
void withdraw(double amt) {
    if (amt > balance) throw new InsufficientBalanceException("Low balance");
    balance -= amt;
}`,
      mistakes: ['catch (Exception e) {} — empty catch hides bugs', 'Catching and only printing, then continuing in a broken state', 'Using exceptions for normal control flow'],
      interview: [['throw vs throws?', 'throw creates/throws the exception object; throws declares in the method signature that it may propagate.']],
      resources: [['dev.java exceptions', 'https://dev.java/learn/exceptions/'], yt('exception handling java telusko')],
      task: 'Add InsufficientBalanceException to BankAccount and handle it in main with a friendly message.',
      problems: [{ level: 'Easy', q: 'Divide two numbers; handle divide-by-zero and invalid input separately.', solution: 'try {\n  int r = a / b;\n  System.out.println(r);\n} catch (ArithmeticException e) {\n  System.out.println("Cannot divide by zero");\n} catch (NumberFormatException e) {\n  System.out.println("Numbers only");\n}' }],
      quiz: { q: 'Which block always runs (almost)?', options: ['try', 'catch', 'finally', 'throws'], answer: 2, explain: 'finally runs whether or not an exception occurred — cleanup code lives there.' } }),

    topic({ id: 'collections', title: 'Collections: List, Set, Map', level: 'Revision', mins: 120,
      what: 'ArrayList vs LinkedList, HashSet vs TreeSet, HashMap internals, Comparable vs Comparator, Iterator, and choosing the right collection.',
      why: 'Used in every layer of a Spring app and asked in almost every Java interview.',
      subs: ['List: ArrayList (fast get) vs LinkedList (fast insert/delete at ends)', 'Set: HashSet (no order), LinkedHashSet (insertion), TreeSet (sorted)', 'Map: HashMap, TreeMap, LinkedHashMap; key rules', 'equals() and hashCode() contract', 'Comparable (natural order) vs Comparator (custom)', 'Iteration: for-each, Iterator, remove safely'],
      concepts: [['HashMap internals', 'hashCode picks a bucket; equals confirms the key. Bad hashCode = slow, broken maps. Always override both together.'], ['Fail-fast', 'Modifying a collection while iterating throws ConcurrentModificationException. Use Iterator.remove() or removeIf.']],
      code: `Map<String, Integer> scores = new HashMap<>();
scores.put("Jaimin", 90);
scores.merge("Jaimin", 5, Integer::sum); // 95
List<String> names = new ArrayList<>(List.of("Asha", "Ravi"));
names.sort(Comparator.reverseOrder());`,
      mistakes: ['Using == to compare Strings/objects instead of equals', 'Overriding equals without hashCode', 'Choosing LinkedList by default — ArrayList wins most cases'],
      interview: [['ArrayList vs LinkedList?', 'ArrayList: O(1) index access, O(n) middle insert. LinkedList: O(n) access, O(1) insert at known node/ends. Default to ArrayList.'], ['HashMap vs Hashtable?', 'HashMap is not synchronized, allows one null key; Hashtable is legacy synchronized. Use ConcurrentHashMap for threads.']],
      resources: [['dev.java collections', 'https://dev.java/learn/api/collections-framework/'], yt('java collections framework telusko arraylist hashmap')],
      task: 'Word-frequency counter: read a paragraph, print top 5 words using HashMap + sorting.',
      problems: [
        { level: 'Easy', q: 'Remove duplicates from a list while keeping order.', solution: 'List<Integer> unique = new ArrayList<>(new LinkedHashSet<>(list));' },
        { level: 'Hard', q: 'Find the first non-repeating character in a string using a map.', solution: 'Map<Character,Integer> freq = new LinkedHashMap<>();\nfor (char c : s.toCharArray()) freq.merge(c, 1, Integer::sum);\nfor (var e : freq.entrySet())\n  if (e.getValue() == 1) return e.getKey();' }],
      quiz: { q: 'Which allows one null key?', options: ['TreeMap', 'HashMap', 'Hashtable', 'None'], answer: 1, explain: 'HashMap allows one null key and multiple null values.' } }),

    topic({ id: 'generics', title: 'Generics', level: 'Revision', mins: 60,
      what: 'Type parameters, bounded types, wildcards (? extends / ? super), type erasure, and reading Spring generic signatures like JpaRepository<User, Long>.',
      why: 'Without generics, Spring Data and ResponseEntity<T> signatures look like noise. With them, they read clearly.',
      subs: ['Generic class Box<T> and generic method', 'Bounded: <T extends Number>', 'Wildcards: ? extends (producer), ? super (consumer) — PECS', 'Type erasure: generics are compile-time only', 'Diamond operator and type inference'],
      concepts: [['Type safety', 'Generics move ClassCastException from runtime to compile time.'], ['PECS', 'Producer Extends, Consumer Super: read from ? extends, write to ? super.']],
      code: `class Box<T> {
    private T value;
    void set(T v) { value = v; }
    T get() { return value; }
}
Box<String> b = new Box<>();
b.set("Spring");
// b.set(42); // compile error — good!`,
      mistakes: ['Using raw types (List without <>)', 'Trying new T() — impossible due to erasure'],
      interview: [['What is type erasure?', 'Generic type info is removed at compile time; bytecode uses Object/casts. That is why new T() and instanceof List<String> fail.']],
      resources: [['dev.java generics', 'https://dev.java/learn/generics/'], yt('generics in java telusko')],
      task: 'Write a generic Pair<K,V> and a generic max() method for Comparable types.',
      problems: [{ level: 'Medium', q: 'Write sum(List<? extends Number>) returning double.', solution: 'static double sum(List<? extends Number> list) {\n  double total = 0;\n  for (Number n : list) total += n.doubleValue();\n  return total;\n}' }],
      quiz: { q: 'JpaRepository<User, Long> — Long is...', options: ['Table name', 'ID type', 'Version', 'Database'], answer: 1, explain: 'Second type parameter is the primary key type.' } }),

    topic({ id: 'streams', title: 'Lambdas & Streams (Java 8+)', mins: 120,
      what: 'Functional interfaces (Predicate, Function, Consumer, Supplier), lambda syntax, method references, Stream pipeline: filter/map/sorted/collect/reduce, groupingBy.',
      why: 'Modern Java and Spring code is full of streams. Interviews test them; daily code benefits from them.',
      subs: ['Lambda syntax and target typing', 'Predicate/Function/Consumer/Supplier from java.util.function', 'Method references: Class::method', 'Stream: filter, map, flatMap, distinct, sorted, limit', 'Terminal: collect, count, reduce, anyMatch, findFirst', 'Collectors: toList, toMap, groupingBy, joining', 'Streams are lazy; one terminal operation only'],
      concepts: [['Intermediate vs terminal', 'Intermediate ops (filter/map) are lazy and return a stream; terminal ops (collect/count) trigger execution.'], ['map vs flatMap', 'map: one-to-one. flatMap: one-to-many, flattens nested collections.']],
      code: `List<String> names = users.stream()
    .filter(u -> u.getAge() >= 18)
    .map(User::getName)
    .sorted()
    .toList(); // Java 16+`,
      mistakes: ['Modifying external state inside stream operations', 'Using streams for simple loops where a for loop is clearer', 'Reusing a stream after a terminal operation'],
      interview: [['Stream vs Collection?', 'Collection stores data; stream processes data in a pipeline without storing, can be lazy/parallel.']],
      resources: [['dev.java streams', 'https://dev.java/learn/api/streams/'], yt('java streams api telusko lambda')],
      task: 'Given 10 products, use streams to: filter in-stock, sort by price, group by category, total value.',
      problems: [
        { level: 'Easy', q: 'From List<Integer>, keep even numbers and square them.', solution: 'list.stream()\n  .filter(n -> n % 2 == 0)\n  .map(n -> n * n)\n  .toList();' },
        { level: 'Hard', q: 'Group employees by department and count each.', solution: 'employees.stream()\n  .collect(Collectors.groupingBy(\n      Employee::getDept, Collectors.counting()));' }],
      quiz: { q: 'Which operation is terminal?', options: ['filter', 'map', 'collect', 'sorted'], answer: 2, explain: 'collect triggers the pipeline and produces a result.' } }),

    topic({ id: 'modern-java', title: 'Optional, Records, Enums & switch', mins: 75,
      what: 'Optional to avoid null checks, records for DTOs, enums with fields/methods, enhanced switch and pattern matching basics.',
      why: 'Records make perfect DTOs in Spring Boot 3; Optional is what repository findById returns.',
      subs: ['Optional: of, ofNullable, orElse, orElseThrow, map, ifPresent', 'Never call get() without checking', 'Record: immutable data carrier, auto equals/hashCode/toString', 'Enum with constructor, fields and methods', 'Switch expressions and pattern matching for instanceof'],
      concepts: [['Optional purpose', 'Makes "maybe absent" explicit in the type. Use as return type, not as field/parameter.'], ['Record', 'final class with final fields; ideal for DTOs and value objects.']],
      code: `public record UserDto(Long id, String name, String email) {}

Optional<User> user = repo.findById(id);
UserDto dto = user
    .map(u -> new UserDto(u.getId(), u.getName(), u.getEmail()))
    .orElseThrow(() -> new RuntimeException("User not found"));`,
      mistakes: ['optional.get() everywhere — defeats the purpose', 'Using records for JPA entities (entities need mutability/no-arg constructor)'],
      interview: [['Why Optional?', 'Avoids NullPointerException and forces callers to handle absence explicitly.']],
      resources: [['dev.java records', 'https://dev.java/learn/records/'], yt('java records optional enum telusko')],
      task: 'Convert a DTO class with getters to a record; use an enum Role { ADMIN, USER } with a label field.',
      problems: [{ level: 'Easy', q: 'Safely get a user name from Optional<User>, default "Guest".', solution: 'String name = optUser.map(User::getName).orElse("Guest");' }],
      quiz: { q: 'Records are...', options: ['Mutable classes', 'Immutable data carriers', 'Interfaces', 'Annotations'], answer: 1, explain: 'Record components are final; accessors are name() style, no setters.' } }),

    topic({ id: 'annotations', title: 'Annotations & reflection basics', mins: 60,
      what: 'What annotations are, @Override/@Deprecated, meta-annotations, retention, and how Spring reads them at runtime via reflection.',
      why: 'Spring is annotation-driven. Understanding that annotations are just metadata read by the framework removes the magic.',
      subs: ['Annotation = metadata, does nothing by itself', 'Built-in: @Override, @Deprecated, @SuppressWarnings', 'Create a custom annotation with @Retention(RUNTIME)', 'Reflection: Class.forName, getDeclaredMethods, getAnnotation', 'How Spring scans @Component classes at startup'],
      concepts: [['Retention', 'SOURCE (compile only), CLASS, RUNTIME (visible via reflection — Spring needs this).'], ['Meta-annotation', 'Annotation on an annotation, e.g. @Service is meta-annotated with @Component.']],
      code: `@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.METHOD)
@interface LogExecution { }

class Demo {
    @LogExecution
    void work() { }
}
// reflection can find @LogExecution and wrap work() with logging`,
      mistakes: ['Thinking the annotation itself runs code — a framework must read it'],
      interview: [['How does Spring know a class is a bean?', 'Component scanning finds @Component (and meta-annotations like @Service) via reflection and registers bean definitions.']],
      resources: [['dev.java annotations', 'https://dev.java/learn/annotations/'], yt('annotations in java reflection telusko')],
      task: 'Create @LogExecution and use reflection to list annotated methods of a class.',
      problems: [{ level: 'Medium', q: 'Print all method names of String class using reflection.', solution: 'for (Method m : String.class.getDeclaredMethods())\n  System.out.println(m.getName());' }],
      quiz: { q: 'Spring annotations need which retention?', options: ['SOURCE', 'CLASS', 'RUNTIME', 'None'], answer: 2, explain: 'RUNTIME retention lets Spring read them via reflection while the app runs.' } }),

    topic({ id: 'threads-jdbc', title: 'Multithreading awareness + JDBC', mins: 90,
      what: 'Thread lifecycle, Runnable, ExecutorService, synchronized basics, race conditions; JDBC Connection/PreparedStatement/ResultSet and why Spring abstracts it away.',
      why: 'You need awareness, not mastery: web servers handle each request on a thread, and JPA sits on top of JDBC.',
      subs: ['Thread vs Runnable; start() vs run()', 'ExecutorService thread pool basics', 'Race condition and synchronized / AtomicInteger', 'Deadlock in simple words', 'JDBC steps: connect, prepare, execute, map ResultSet, close', 'PreparedStatement prevents SQL injection'],
      concepts: [['Thread pool', 'Tomcat reuses ~200 threads for requests instead of creating one per request.'], ['SQL injection', 'String-concatenated queries let attackers inject SQL. PreparedStatement parameters are always safe.']],
      code: `String sql = "SELECT * FROM users WHERE email = ?";
try (Connection c = DriverManager.getConnection(url, user, pass);
     PreparedStatement ps = c.prepareStatement(sql)) {
    ps.setString(1, email);
    ResultSet rs = ps.executeQuery();
    while (rs.next()) System.out.println(rs.getString("name"));
}`,
      mistakes: ['Calling run() instead of start() — no new thread', 'Concatenating user input into SQL strings', 'Sharing mutable state across threads without synchronization'],
      interview: [['start() vs run()?', 'start() creates a new thread that calls run(); calling run() directly is just a normal method call.']],
      resources: [['dev.java concurrency', 'https://dev.java/learn/new-features/'], yt('multithreading java telusko jdbc tutorial')],
      task: 'Write a JDBC program inserting and reading users from MySQL/H2; then note how much boilerplate it took.',
      problems: [{ level: 'Medium', q: 'Increment a counter from 10 threads safely.', solution: 'AtomicInteger counter = new AtomicInteger();\n// each thread: counter.incrementAndGet();\n// or synchronized block around counter++' }],
      quiz: { q: 'PreparedStatement mainly protects against...', options: ['Deadlock', 'SQL injection', 'Memory leak', 'NullPointer'], answer: 1, explain: 'Parameters are bound safely, never parsed as SQL.' } }),
  ],
},
{
  id: 'p2', icon: '🌱', title: 'Phase 2 · Spring Core Concepts', weeks: 'Week 4', color: '#22c55e',
  tagline: 'No old XML Spring. Learn IoC, DI and beans inside Spring Boot — this is the heart of everything.',
  boss: [
    { q: 'Dependency Injection means...', options: ['Class creates its own dependencies with new', 'Framework supplies dependencies from outside', 'Dependencies are global statics', 'No dependencies allowed'], answer: 1, explain: 'Spring creates objects and injects them where needed — loose coupling, easy testing.' },
    { q: 'Default bean scope in Spring?', options: ['Prototype', 'Request', 'Singleton', 'Session'], answer: 2, explain: 'One shared instance per container by default. Keep singleton beans stateless.' },
    { q: 'Best injection style today?', options: ['Field injection', 'Setter injection', 'Constructor injection', 'Static injection'], answer: 2, explain: 'Constructor injection: immutable, testable, fails fast on missing/circular deps.' },
  ],
  topics: [
    topic({ id: 'ioc-di', title: 'IoC & Dependency Injection', mins: 90,
      what: 'Inversion of Control: the framework creates and wires objects. Constructor, setter and field injection; why constructor injection wins.',
      why: 'This is THE Spring concept. Every interview starts here, and every class you write uses it.',
      subs: ['Problem: tight coupling with new inside classes', 'IoC container creates and manages objects (beans)', 'Constructor injection (preferred) + final fields', 'Setter and field injection — and why to avoid field', '@Autowired: when needed and when implicit', 'DI makes unit testing with mocks easy'],
      concepts: [['Tight vs loose coupling', 'new MySqlRepo() inside a service locks you in. Injecting a Repository interface lets you swap/mock implementations.'], ['Single constructor rule', 'With one constructor, Spring injects automatically — @Autowired optional.']],
      code: `@Service
public class UserService {
    private final UserRepository repo; // interface

    public UserService(UserRepository repo) { // injected by Spring
        this.repo = repo;
    }
}`,
      mistakes: ['Field injection with @Autowired on private fields (hidden dependencies, hard to test)', 'Creating beans with new and wondering why injection is null'],
      interview: [['What is IoC?', 'Control of object creation/wiring moves from your code to the framework container. DI is how IoC is achieved in Spring.'], ['Why constructor injection?', 'Immutability, required deps guaranteed, easy unit tests, circular deps detected at startup.']],
      resources: [['Spring DI guide', 'https://spring.io/guides/gs/dependency-injection'], yt('dependency injection spring boot telusko ioc')],
      task: 'Build NotificationService depending on a MessageSender interface; swap Email/SMS implementations via config.',
      problems: [{ level: 'Easy', q: 'Refactor: class OrderService { Payment p = new UpiPayment(); } to constructor injection.', solution: '@Service\nclass OrderService {\n  private final Payment payment;\n  OrderService(Payment payment) { this.payment = payment; }\n}' }],
      quiz: { q: 'Who creates beans in Spring?', options: ['You, with new', 'The IoC container', 'The database', 'Tomcat only'], answer: 1, explain: 'The ApplicationContext (IoC container) instantiates and wires beans.' } }),

    topic({ id: 'beans-context', title: 'Beans & ApplicationContext', mins: 75,
      what: 'What a bean is, ApplicationContext as the container, component scanning, bean definition vs instance, and startup sequence.',
      why: 'Understanding the container explains 80% of Spring errors like NoSuchBeanDefinitionException.',
      subs: ['Bean = object managed by Spring container', 'ApplicationContext: holds and wires all beans', '@SpringBootApplication = @Configuration + @EnableAutoConfiguration + @ComponentScan', 'Component scan base package rule (main class package)', 'Bean naming and @Qualifier for multiple candidates', '@Primary to pick a default implementation'],
      concepts: [['Component scan', 'Spring scans the main class package and sub-packages for @Component classes. Beans outside are invisible.'], ['Ambiguous beans', 'Two implementations of one interface → NoUniqueBeanDefinitionException. Fix with @Primary or @Qualifier.']],
      code: `@SpringBootApplication
public class ShopApplication {
    public static void main(String[] args) {
        var ctx = SpringApplication.run(ShopApplication.class, args);
        UserService s = ctx.getBean(UserService.class);
    }
}`,
      mistakes: ['Putting classes outside the main package tree', 'Two beans of same type without @Primary/@Qualifier'],
      interview: [['BeanFactory vs ApplicationContext?', 'ApplicationContext extends BeanFactory with events, i18n, AOP integration — always used in Boot.']],
      resources: [['Spring Boot docs', 'https://docs.spring.io/spring-boot/index.html'], yt('spring boot applicationcontext component scan explained')],
      task: 'Intentionally move a @Service outside the scan package, read the error, fix it. Note the error text.',
      problems: [{ level: 'Medium', q: 'Two PaymentService beans exist; inject the UPI one specifically.', solution: 'public OrderService(@Qualifier("upiPayment") PaymentService payment) {\n  this.payment = payment;\n}' }],
      quiz: { q: 'Component scanning starts from...', options: ['Root of disk', 'Package of the main application class', 'resources folder', 'pom.xml'], answer: 1, explain: 'Main class package + sub-packages. Keep everything under it.' } }),

    topic({ id: 'scopes-lifecycle', title: 'Bean scopes & lifecycle', mins: 75,
      what: 'Singleton, prototype, request/session scopes; lifecycle callbacks @PostConstruct/@PreDestroy; lazy vs eager initialization.',
      why: 'Singleton beans shared across threads must be stateless — a classic production bug and interview trap.',
      subs: ['Singleton (default): one instance, shared', 'Prototype: new instance per injection/lookup', 'Request/session scopes in web apps', '@PostConstruct init and @PreDestroy cleanup', 'InitializingBean/DisposableBean (older style)', '@Lazy initialization and its trade-offs'],
      concepts: [['Stateless singleton', 'Never store per-request data in singleton fields — threads overwrite each other. Use method parameters/locals.'], ['Prototype gotcha', 'Injecting prototype into singleton gives one instance forever unless you use ObjectProvider/@Lookup.']],
      code: `@Service
public class CacheService {
    @PostConstruct
    void init() { System.out.println("Cache warming up"); }

    @PreDestroy
    void shutdown() { System.out.println("Cache closing"); }
}`,
      mistakes: ['Storing logged-in user in a singleton service field', 'Expecting @PreDestroy for prototype beans (Spring does not manage their destruction)'],
      interview: [['Singleton scope vs Singleton pattern?', 'Spring singleton = one per container. Pattern singleton = one per classloader via private constructor. Different things.']],
      resources: [['Spring bean scopes', 'https://docs.spring.io/spring-framework/reference/core/beans/factory-scopes.html'], yt('spring bean scope singleton prototype lifecycle')],
      task: 'Create singleton and prototype beans, print hashCode from two injections, observe the difference.',
      problems: [{ level: 'Easy', q: 'A counter field in a @Service increments wrongly under load. Why and fix?', solution: 'Service is a singleton shared by all request threads; counter++ is not atomic.\nFix: AtomicInteger, or better keep state in DB/stateless design.' }],
      quiz: { q: 'Default scope of a @Service bean?', options: ['Prototype', 'Singleton', 'Request', 'Session'], answer: 1, explain: 'Singleton — one shared instance per ApplicationContext.' } }),

    topic({ id: 'stereotypes', title: 'Stereotype annotations & layers', mins: 60,
      what: '@Component, @Service, @Repository, @Controller/@RestController, @Configuration — same mechanism, different meaning and extras.',
      why: 'Layered architecture (Controller → Service → Repository) is how every Spring job codebase is organized.',
      subs: ['@Component: generic bean', '@Service: business logic layer', '@Repository: data layer + exception translation', '@RestController: API layer returning JSON', 'Layer rules: controller never talks to repository directly', 'DTOs between layers, entities stay inside'],
      concepts: [['Exception translation', '@Repository converts vendor SQL exceptions into Spring DataAccessException hierarchy.'], ['Why layers', 'Separation of concerns: HTTP in controller, rules in service, queries in repository. Testable and replaceable.']],
      code: `@RestController        // HTTP in/out
class UserController { private final UserService service; }

@Service               // business rules
class UserService { private final UserRepository repo; }

@Repository            // database
interface UserRepository extends JpaRepository<User, Long> { }`,
      mistakes: ['Business logic inside controllers', 'Returning JPA entities directly from APIs (leaks fields, lazy-loading errors)'],
      interview: [['@Component vs @Service?', 'Both create beans; @Service marks the service layer semantically. @Repository adds exception translation.']],
      resources: [['Spring stereotypes', 'https://docs.spring.io/spring-framework/reference/core/beans/classpath-scanning.html'], yt('spring boot layered architecture controller service repository')],
      task: 'Draw your Todo app layers on paper; label what each layer may and may not do.',
      problems: [{ level: 'Easy', q: 'Where should "email must be unique" rule live: controller, service or repository?', solution: 'Service layer (business rule), backed by a UNIQUE constraint in DB. Controller only validates format.' }],
      quiz: { q: 'Which annotation adds DB exception translation?', options: ['@Service', '@Component', '@Repository', '@Controller'], answer: 2, explain: '@Repository enables PersistenceExceptionTranslationPostProcessor.' } }),

    topic({ id: 'config-bean', title: '@Configuration, @Bean & AOP intro', mins: 90,
      what: 'Java-based configuration, defining beans for third-party classes, @Value/@ConfigurationProperties preview, and AOP concepts (aspect, advice, pointcut) behind @Transactional and security.',
      why: 'You will configure beans you cannot annotate (libraries) and must understand the proxy magic behind transactions.',
      subs: ['@Configuration class + @Bean methods', 'Bean method parameters are injected automatically', 'When to use @Bean vs @Component', 'AOP: cross-cutting concerns (logging, transactions, security)', 'Proxy: Spring wraps beans; self-invocation bypasses proxy', '@Transactional works via proxy — calling own method internally skips it'],
      concepts: [['Proxy', 'Spring creates a wrapper around your bean; extra behaviour runs before/after your method.'], ['Self-invocation trap', 'this.method() inside the same class bypasses the proxy, so @Transactional/@Cacheable silently do nothing.']],
      code: `@Configuration
class AppConfig {
    @Bean
    PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}`,
      mistakes: ['Annotating library classes you do not own — use @Bean instead', 'Expecting @Transactional on a private or self-called method to work'],
      interview: [['@Component vs @Bean?', '@Component: class-level, for your own classes via scanning. @Bean: method-level, for manual/third-party bean creation with custom setup.']],
      resources: [['Spring Java config', 'https://docs.spring.io/spring-framework/reference/core/beans/java.html'], yt('spring aop explained proxy transactional self invocation')],
      task: 'Define a RestTemplate/WebClient bean via @Bean; write a logging aspect with @Around for service methods.',
      problems: [{ level: 'Hard', q: '@Transactional save() called from another method of same class does not roll back. Why?', solution: 'Self-invocation bypasses the Spring proxy, so no transaction starts.\nFix: move method to another bean, or inject self via ObjectProvider.' }],
      quiz: { q: '@Transactional works through...', options: ['Inheritance', 'A proxy around the bean', 'Static methods', 'The database driver'], answer: 1, explain: 'AOP proxy intercepts the call and manages the transaction.' } }),
  ],
},
{
  id: 'p3', icon: '🚀', title: 'Phase 3 · Spring Boot Basics', weeks: 'Week 5', color: '#06b6d4',
  tagline: 'Starters, auto-configuration and properties — why Boot feels magical, and how to control it.',
  boss: [
    { q: 'A starter dependency mainly provides...', options: ['UI themes', 'A curated set of dependencies for a feature', 'A database', 'Hosting'], answer: 1, explain: 'spring-boot-starter-web brings Spring MVC, Jackson, embedded Tomcat, validation.' },
    { q: 'Auto-configuration decides based on...', options: ['Random choice', 'Classpath and properties (conditions)', 'File name', 'Git branch'], answer: 1, explain: '@ConditionalOnClass etc.: if a library is present and no bean defined, Boot configures sensible defaults.' },
    { q: 'Profile-specific file for dev?', options: ['application-dev.properties', 'dev.xml', 'profile.txt', 'pom-dev.xml'], answer: 0, explain: 'application-{profile}.properties, activated via spring.profiles.active.' },
  ],
  topics: [
    topic({ id: 'initializr', title: 'Spring Initializr & project structure', mins: 60,
      what: 'Generate projects at start.spring.io, understand folders, main class, resources, tests, and how the embedded server starts.',
      why: 'Every project starts here. Knowing the structure makes any codebase readable in minutes.',
      subs: ['Initializr: Maven, Java 21, Boot 3.x, dependencies', 'src/main/java, src/main/resources, src/test/java', 'Main class and SpringApplication.run', 'Embedded Tomcat: no external server install', 'Run via IDE, mvn spring-boot:run, and java -jar', 'DevTools for auto-restart during development'],
      concepts: [['Fat jar', 'Packaged jar contains your code + all dependencies + embedded Tomcat. One file to deploy.'], ['Convention over configuration', 'Standard layout means zero XML/config to start.']],
      code: `@SpringBootApplication
public class TodoApplication {
    public static void main(String[] args) {
        SpringApplication.run(TodoApplication.class, args);
    }
}
// mvn clean package -> target/todo-0.0.1-SNAPSHOT.jar
// java -jar target/todo-0.0.1-SNAPSHOT.jar`,
      mistakes: ['Moving the main class away from the root package', 'Forgetting to rebuild jar before java -jar testing'],
      interview: [['How does a Boot app run without external Tomcat?', 'Embedded servlet container (Tomcat by default) is a dependency inside the fat jar.']],
      resources: [['Spring Initializr', 'https://start.spring.io/'], yt('spring boot project structure telusko first project')],
      task: 'Generate a project with Web + DevTools, run it three ways (IDE, Maven, jar).',
      problems: [{ level: 'Easy', q: 'Port 8080 already in use. Two fixes?', solution: '1) Stop the other process.\n2) Change port: server.port=8081 in application.properties.' }],
      quiz: { q: 'Where do application.properties live?', options: ['src/main/java', 'src/main/resources', 'target', 'Root only'], answer: 1, explain: 'src/main/resources is on the classpath; Boot reads config from there.' } }),

    topic({ id: 'starters-autoconfig', title: 'Starters & auto-configuration', mins: 75,
      what: 'How starters bundle dependencies, how auto-configuration conditions work, overriding defaults, and viewing the auto-config report.',
      why: 'This is the difference between using Boot and understanding Boot — interviewers probe exactly this.',
      subs: ['Common starters: web, data-jpa, security, validation, actuator, test', 'Auto-config: @ConditionalOnClass/@ConditionalOnMissingBean', 'Your bean definition beats auto-configuration', '--debug flag: positive/negative matches report', 'Excluding an auto-configuration when needed'],
      concepts: [['Opinionated defaults', 'Boot guesses sensible config from your classpath; you override only what differs.'], ['Back-off', 'If you define your own bean of a type, Boot backs off and uses yours.']],
      code: `<!-- One dependency = MVC + Jackson + Tomcat + validation -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
</dependency>
<!-- Run with --debug to see auto-configuration report -->`,
      mistakes: ['Adding random dependency versions instead of starters', 'Fighting auto-config instead of defining your own bean'],
      interview: [['What is auto-configuration?', 'Boot inspects classpath/properties and configures beans automatically with sensible defaults, backing off when you define your own.']],
      resources: [['Boot auto-config docs', 'https://docs.spring.io/spring-boot/reference/using/auto-configuration.html'], yt('spring boot auto configuration explained starters')],
      task: 'Run with --debug, find 5 auto-configurations that matched and why.',
      problems: [{ level: 'Medium', q: 'You added starter-data-jpa but app fails: Failed to configure a DataSource. Why?', solution: 'JPA starter expects a database. Add H2/MySQL driver + spring.datasource.* properties, or remove the starter.' }],
      quiz: { q: 'If you define your own DataSource bean, Boot will...', options: ['Crash', 'Use yours and back off', 'Use both', 'Ignore yours'], answer: 1, explain: '@ConditionalOnMissingBean makes auto-config back off.' } }),

    topic({ id: 'properties-profiles', title: 'Properties, YAML & Profiles', mins: 75,
      what: 'application.properties vs yml, @Value, type-safe @ConfigurationProperties, environment variables, and dev/test/prod profiles.',
      why: 'Real apps run in multiple environments with different DBs and secrets. Hardcoding config is a job-losing habit.',
      subs: ['Common props: server.port, spring.datasource.*, logging levels', 'YAML structure and indentation rules', '@Value("${app.name}") injection with defaults', '@ConfigurationProperties for grouped type-safe config', 'Profiles: application-dev.yml, spring.profiles.active', 'Secrets via environment variables, never in Git'],
      concepts: [['Externalized config', 'Same jar, different config per environment via properties/env vars.'], ['Relaxed binding', 'app.max-size, APP_MAX_SIZE env var and app.maxSize all bind to the same property.']],
      code: `# application.yml
spring:
  profiles:
    active: dev
  datasource:
    url: jdbc:mysql://localhost:3306/todo
    username: \${DB_USER:root}
    password: \${DB_PASS}
server:
  port: 8080`,
      mistakes: ['Committing DB passwords to GitHub', 'YAML tabs instead of spaces', 'Different code per environment instead of different config'],
      interview: [['@Value vs @ConfigurationProperties?', '@Value for single values; @ConfigurationProperties for grouped, type-safe, validated config objects.']],
      resources: [['Boot externalized config', 'https://docs.spring.io/spring-boot/reference/features/external-config.html'], yt('spring boot profiles application properties yml')],
      task: 'Create dev/prod profiles with different ports and DB names; switch via env var and verify.',
      problems: [{ level: 'Easy', q: 'Inject app.name with default "Quest" using @Value.', solution: '@Value("${app.name:Quest}")\nprivate String appName;' }],
      quiz: { q: 'Best place for production DB password?', options: ['application.yml in Git', 'Environment variable / secret manager', 'Code constant', 'README'], answer: 1, explain: 'Secrets come from environment/secret store, referenced as ${DB_PASS}.' } }),

    topic({ id: 'logging', title: 'Logging done right', mins: 45,
      what: 'SLF4J + Logback, log levels, parameterized logging, per-package levels, and what never to log.',
      why: 'System.out.println does not exist in production. Logs are how you debug deployed apps.',
      subs: ['Levels: TRACE < DEBUG < INFO < WARN < ERROR', 'Logger per class via LoggerFactory / @Slf4j (Lombok)', 'Parameterized: log.info("User {} created", id)', 'Set levels per package in properties', 'Never log passwords, tokens, full card numbers'],
      concepts: [['Parameterized logging', 'String built only if level enabled; also cleaner than concatenation.'], ['MDC', 'Mapped Diagnostic Context adds request/user id to every log line for tracing.']],
      code: `private static final Logger log = LoggerFactory.getLogger(UserService.class);

log.info("Creating user email={}", email);
log.warn("Login failed for email={}", email);
log.error("Payment failed orderId={}", orderId, exception);`,
      mistakes: ['System.out.println in committed code', 'log.error(e.getMessage()) losing the stack trace', 'Logging sensitive data'],
      interview: [['Why SLF4J?', 'Facade: code against SLF4J API, swap Logback/Log4j2 implementation without code changes.']],
      resources: [['Boot logging docs', 'https://docs.spring.io/spring-boot/reference/features/logging.html'], yt('spring boot logging slf4j logback')],
      task: 'Replace printlns in a practice project with proper logs at correct levels.',
      problems: [{ level: 'Easy', q: 'Set com.example package to DEBUG, root to INFO.', solution: 'logging.level.root=INFO\nlogging.level.com.example=DEBUG' }],
      quiz: { q: 'Which level for a recoverable problem worth attention?', options: ['TRACE', 'DEBUG', 'WARN', 'INFO'], answer: 2, explain: 'WARN = potential problem; ERROR = failure needing action.' } }),
  ],
},
{
  id: 'p4', icon: '🌐', title: 'Phase 4 · REST APIs', weeks: 'Weeks 6–7', color: '#8b5cf6',
  tagline: 'Build clean JSON APIs your React frontend will love: DTOs, validation, proper errors, pagination.',
  boss: [
    { q: '@RestController = ?', options: ['@Controller + @ResponseBody', '@Service + @Component', '@Controller + @Repository', '@Bean + @Configuration'], answer: 0, explain: 'Return values are written directly as JSON response body.' },
    { q: 'Where does request JSON map to a Java object?', options: ['@PathVariable', '@RequestParam', '@RequestBody', '@RequestHeader'], answer: 2, explain: '@RequestBody deserializes JSON (Jackson) into your DTO.' },
    { q: 'Validation fails on @Valid DTO. Default status?', options: ['200', '400', '404', '500'], answer: 1, explain: '400 Bad Request via MethodArgumentNotValidException — handle it globally for clean errors.' },
  ],
  topics: [
    topic({ id: 'controllers', title: 'Controllers & request mapping', mins: 90,
      what: '@RestController, @RequestMapping, @GetMapping/@PostMapping/@PutMapping/@PatchMapping/@DeleteMapping, produces/consumes, and clean URL design.',
      why: 'The front door of every backend. Clean mapping = APIs frontend devs (including future you) enjoy.',
      subs: ['Class-level @RequestMapping("/api/users")', 'Method mappings per HTTP verb', '@PathVariable for resource identity', '@RequestParam for filters/search/pagination', '@RequestHeader for tokens/metadata', 'Return DTOs, not entities'],
      concepts: [['Path vs query', '/users/5 = identity (path). /users?role=admin = filtering (query).'], ['Jackson', 'Converts Java objects to JSON and back automatically via getters/records.']],
      code: `@RestController
@RequestMapping("/api/users")
public class UserController {
    @GetMapping("/{id}")
    public UserDto getById(@PathVariable Long id) { ... }

    @GetMapping
    public List<UserDto> search(@RequestParam(required = false) String name) { ... }
}`,
      mistakes: ['Verb URLs like /getUserById', 'One giant controller for everything', 'Returning entities with lazy relations (serialization errors)'],
      interview: [['@Controller vs @RestController?', '@Controller returns view names; @RestController returns data (JSON) via @ResponseBody on every method.']],
      resources: [['Building a RESTful Web Service', 'https://spring.io/guides/gs/rest-service'], yt('spring boot rest controller getmapping postmapping telusko')],
      task: 'In-memory Todo CRUD API (list + map storage) tested in Postman. No DB yet.',
      problems: [{ level: 'Easy', q: 'Endpoint: GET /api/products?category=phone&maxPrice=20000', solution: '@GetMapping("/api/products")\npublic List<ProductDto> list(\n  @RequestParam(required = false) String category,\n  @RequestParam(required = false) Double maxPrice) { ... }' }],
      quiz: { q: 'Which annotation reads /users/{id}?', options: ['@RequestParam', '@PathVariable', '@RequestBody', '@ModelAttribute'], answer: 1, explain: '@PathVariable binds URI template variables.' } }),

    topic({ id: 'dto-body', title: 'Request bodies & DTOs', mins: 75,
      what: 'Create/update/response DTOs as records, mapping entity↔DTO manually or with MapStruct, and why entities never cross the API boundary.',
      why: 'DTOs protect your DB structure, prevent over-posting attacks, and let API evolve independently.',
      subs: ['CreateUserRequest, UpdateUserRequest, UserResponse records', 'Manual mapping methods (fromEntity/toEntity)', 'MapStruct awareness for larger projects', 'Ignoring unknown JSON fields safely', 'Partial update semantics with PATCH'],
      concepts: [['Over-posting', 'If clients bind directly to entities, they can set fields like role=ADMIN. DTOs whitelist input.'], ['API versioning', 'DTOs let internal model change without breaking clients.']],
      code: `public record CreateUserRequest(String name, String email, String password) {}
public record UserResponse(Long id, String name, String email) {
    static UserResponse from(User u) {
        return new UserResponse(u.getId(), u.getName(), u.getEmail());
    }
}`,
      mistakes: ['Exposing password/hash in response DTO', 'One DTO reused for create, update and response with conflicting rules'],
      interview: [['Why DTOs?', 'Decouple API from DB model, control exposed fields, validate input shape, avoid lazy-loading serialization issues.']],
      resources: [['Baeldung DTO pattern', 'https://www.baeldung.com/entity-to-and-from-dto-for-a-java-spring-application'], yt('dto pattern spring boot request response')],
      task: 'Add DTOs to Todo API; ensure internal fields never appear in JSON.',
      problems: [{ level: 'Medium', q: 'PATCH update where null means "do not change" — how to distinguish from "set null"?', solution: 'Simple approach: only update non-null fields.\nStrict approach: use JsonNullable or Map<String,Object> to detect present fields.' }],
      quiz: { q: 'Best DTO type in Boot 3?', options: ['Entity class', 'Record', 'Map', 'String'], answer: 1, explain: 'Records: immutable, concise, Jackson supports them.' } }),

    topic({ id: 'validation', title: 'Validation with Bean Validation', mins: 60,
      what: 'spring-boot-starter-validation, @NotBlank/@Email/@Size/@Min/@Pattern, @Valid on parameters, custom validators, validation groups awareness.',
      why: 'Never trust client input. Validation at the boundary keeps garbage out of your service and DB.',
      subs: ['Add validation starter', 'Field constraints on DTO records', '@Valid @RequestBody triggers validation', 'Custom messages per constraint', '@Validated for path/query params', 'Cross-field custom validator (password match)'],
      concepts: [['Fail fast', 'Invalid input rejected with 400 before business logic runs.'], ['Defense in depth', 'DTO validation + service rules + DB constraints together.']],
      code: `public record CreateUserRequest(
    @NotBlank @Size(min = 2, max = 50) String name,
    @NotBlank @Email String email,
    @NotBlank @Size(min = 8) String password
) {}

@PostMapping
public UserResponse create(@Valid @RequestBody CreateUserRequest req) { ... }`,
      mistakes: ['Validating only in frontend', 'Putting @Valid on entity instead of DTO', 'Generic "invalid input" with no field details'],
      interview: [['@Valid vs @Validated?', '@Valid is standard Bean Validation (nested too); @Validated is Spring\'s, supports groups and method-level validation.']],
      resources: [['Validating form input guide', 'https://spring.io/guides/gs/validating-form-input'], yt('spring boot validation valid notblank email')],
      task: 'Add validation to Todo/User DTOs; verify 400 responses in Postman for bad input.',
      problems: [{ level: 'Easy', q: 'Age field must be 18–100 and required.', solution: '@NotNull @Min(18) @Max(100) Integer age' }],
      quiz: { q: 'Which starter enables @Valid?', options: ['starter-web only', 'starter-validation', 'starter-data-jpa', 'starter-actuator'], answer: 1, explain: 'Hibernate Validator via spring-boot-starter-validation (web starter does not include it in Boot 3).' } }),

    topic({ id: 'errors', title: 'Global exception handling', mins: 75,
      what: '@ControllerAdvice + @ExceptionHandler, consistent error JSON (timestamp, status, message, field errors), custom ResourceNotFoundException, ProblemDetail (RFC 7807).',
      why: 'Consistent errors make frontend integration easy and your API look professional in interviews.',
      subs: ['Custom exceptions: NotFound, BadRequest, Conflict', '@RestControllerAdvice global handler', 'Handle MethodArgumentNotValidException → field errors map', 'Handle generic Exception → 500 without leaking internals', 'Spring ProblemDetail standard format', 'Log server errors, return safe messages'],
      concepts: [['Error contract', 'Same JSON shape for every error; frontend codes against it once.'], ['No stack traces to clients', 'Leaks internals and helps attackers. Log details server-side.']],
      code: `@RestControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(ResourceNotFoundException.class)
    ResponseEntity<ErrorResponse> handleNotFound(ResourceNotFoundException ex) {
        return ResponseEntity.status(404)
            .body(new ErrorResponse(404, ex.getMessage()));
    }
}`,
      mistakes: ['try-catch in every controller method', 'Returning 200 with error string', 'Exposing SQL/stack details in responses'],
      interview: [['How do you handle exceptions globally?', '@RestControllerAdvice with @ExceptionHandler methods mapping exception types to status + error body.']],
      resources: [['Spring error handling', 'https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-exceptionhandler.html'], yt('controlleradvice exception handling spring boot')],
      task: 'Implement global handler for Todo API: 404, 400 validation, 500 fallback.',
      problems: [{ level: 'Medium', q: 'Return validation errors as {field: message} map with 400.', solution: '@ExceptionHandler(MethodArgumentNotValidException.class)\nResponseEntity<Map<String,String>> handle(MethodArgumentNotValidException ex) {\n  Map<String,String> errors = new HashMap<>();\n  ex.getBindingResult().getFieldErrors()\n    .forEach(e -> errors.put(e.getField(), e.getDefaultMessage()));\n  return ResponseEntity.badRequest().body(errors);\n}' }],
      quiz: { q: 'Annotation for global REST error handling?', options: ['@Controller', '@RestControllerAdvice', '@Service', '@Configuration'], answer: 1, explain: '@RestControllerAdvice = @ControllerAdvice + @ResponseBody.' } }),

    topic({ id: 'responseentity', title: 'ResponseEntity & status codes', mins: 45,
      what: 'Controlling status, headers (Location), and body; 201 Created, 204 No Content, 409 Conflict in practice.',
      why: 'Correct status codes are API correctness — clients and interviewers notice.',
      subs: ['ResponseEntity.ok / status / noContent / created(uri)', 'Location header on creation', 'Headers: caching, custom metadata', 'When plain return type is enough'],
      concepts: [['201 + Location', 'POST success returns new resource URL in Location header.'], ['204', 'Success, no body — typical DELETE response.']],
      code: `@PostMapping
public ResponseEntity<UserResponse> create(@Valid @RequestBody CreateUserRequest req) {
    UserResponse saved = service.create(req);
    URI location = URI.create("/api/users/" + saved.id());
    return ResponseEntity.created(location).body(saved);
}`,
      mistakes: ['200 for creation, 200 for deletion with message body', 'Using 500 for client mistakes'],
      interview: [['401 vs 403 vs 404 hiding?', '401 unauthenticated, 403 forbidden; sometimes 404 is returned instead of 403 to not reveal resource existence.']],
      resources: [['MDN status codes', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status'], yt('responseentity spring boot status codes')],
      task: 'Update Todo API: POST→201+Location, DELETE→204, missing→404.',
      problems: [{ level: 'Easy', q: 'Return 409 when email already exists.', solution: 'throw new ResponseStatusException(HttpStatus.CONFLICT, "Email already exists");\n// or handle a custom DuplicateException in @RestControllerAdvice' }],
      quiz: { q: 'DELETE success, no body →', options: ['200', '201', '204', '404'], answer: 2, explain: '204 No Content.' } }),

    topic({ id: 'pagination', title: 'Pagination, sorting, filtering & CORS', mins: 75,
      what: 'Pageable/Page from Spring Data, sort parameters, search filters, response shape for lists, and CORS for your React frontend.',
      why: 'Real lists are never "return everything". And without CORS your React app cannot call the API.',
      subs: ['Pageable param: ?page=0&size=10&sort=name,asc', 'Page<T> response: content, totalElements, totalPages', 'Cap page size to protect the server', 'Filter params combined with pagination', 'CORS: @CrossOrigin vs global WebMvcConfigurer', 'Preflight OPTIONS requests explained'],
      concepts: [['Offset pagination', 'Simple, jump-to-page; deep pages get slow. Cursor pagination for huge feeds (later).'], ['CORS is browser-enforced', 'Server declares allowed origins; browser blocks others. Postman ignores CORS.']],
      code: `@GetMapping
public Page<UserResponse> list(Pageable pageable) {
    return service.list(pageable);
}
// GET /api/users?page=0&size=10&sort=name,asc`,
      mistakes: ['Returning unbounded lists', 'CORS allowedOrigins("*") with credentials in production', 'Exposing Page entity directly without DTO mapping'],
      interview: [['What is CORS?', 'Browser security: cross-origin JS calls need server permission via Access-Control-Allow-Origin headers; preflight checks non-simple requests.']],
      resources: [['Spring Data pagination', 'https://docs.spring.io/spring-data/jpa/reference/repositories/paging-sorting.html'], yt('spring boot pagination pageable cors react')],
      task: 'Add pagination+sorting to Todo list; connect a tiny React page and fix CORS properly.',
      problems: [{ level: 'Medium', q: 'Default page size 10, max 50, default sort createdAt desc.', solution: 'public Page<TodoDto> list(\n  @PageableDefault(size = 10, sort = "createdAt",\n      direction = Sort.Direction.DESC) Pageable pageable) { ... }\n// cap size in service or via spring.data.web.pageable.max-page-size=50' }],
      quiz: { q: 'CORS errors appear in...', options: ['Postman', 'Browser only', 'Database', 'Maven build'], answer: 1, explain: 'CORS is enforced by browsers; server-to-server calls are unaffected.' } }),
  ],
},
{
  id: 'p5', icon: '🗄️', title: 'Phase 5 · Database with Spring Data JPA', weeks: 'Weeks 8–9', color: '#ec4899',
  tagline: 'Entities, relationships, repositories, transactions — and the N+1 trap that bites every beginner.',
  boss: [
    { q: 'JpaRepository gives you...', options: ['Only save()', 'CRUD + pagination + sorting out of the box', 'UI pages', 'Security'], answer: 1, explain: 'Extend JpaRepository<Entity, Id> and Spring generates the implementation.' },
    { q: 'N+1 problem means...', options: ['1 query total', '1 query + N extra queries for related data', 'N databases', '1 table missing'], answer: 1, explain: 'Fetching 100 users then lazy-loading each user\'s orders = 101 queries. Fix with JOIN FETCH / EntityGraph.' },
    { q: '@Transactional on a service method ensures...', options: ['Faster queries', 'All DB changes commit together or roll back together', 'Caching', 'Validation'], answer: 1, explain: 'Atomicity: exception (unchecked) triggers rollback.' },
  ],
  topics: [
    topic({ id: 'jpa-entities', title: 'JPA, Hibernate & entities', mins: 90,
      what: 'ORM idea, @Entity/@Id/@GeneratedValue, column mapping, ddl-auto modes, H2 for learning then MySQL/PostgreSQL.',
      why: 'JPA is the standard data layer in Java jobs. Hibernate is the engine under it.',
      subs: ['ORM: objects ↔ tables mapping', '@Entity, @Table, @Id, @GeneratedValue(IDENTITY)', '@Column: nullable, unique, length', 'No-arg constructor requirement; getters/setters', 'spring.jpa.hibernate.ddl-auto: update vs validate vs none', 'show-sql to see generated queries while learning', 'H2 console for practice, MySQL/Postgres for projects'],
      concepts: [['JPA vs Hibernate', 'JPA is the specification (interfaces/annotations); Hibernate is the implementation.'], ['ddl-auto danger', 'create/update auto-changes schema — fine for learning, dangerous in production. Use migrations (Flyway) there.']],
      code: `@Entity
@Table(name = "users")
public class User {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String email;
    // no-arg constructor + getters/setters
}`,
      mistakes: ['Using records as entities', 'ddl-auto=create in production (drops tables!)', 'No equals/hashCode thought for entities in sets'],
      interview: [['JPA vs Hibernate vs Spring Data JPA?', 'JPA = spec, Hibernate = JPA implementation/ORM, Spring Data JPA = repository abstraction on top reducing boilerplate.']],
      resources: [['Accessing data with JPA guide', 'https://spring.io/guides/gs/accessing-data-jpa'], yt('spring data jpa hibernate telusko entity')],
      task: 'Todo API v2: persist todos in MySQL (or H2 first), watch SQL with show-sql=true.',
      problems: [{ level: 'Easy', q: 'Product entity: id, name (required), price, sku (unique).', solution: '@Entity\npublic class Product {\n  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)\n  private Long id;\n  @Column(nullable = false) private String name;\n  private double price;\n  @Column(unique = true) private String sku;\n}' }],
      quiz: { q: 'Safe ddl-auto for production?', options: ['create', 'create-drop', 'validate / none + migrations', 'update always'], answer: 2, explain: 'Validate schema, change it with Flyway/Liquibase migrations.' } }),

    topic({ id: 'relationships', title: 'Entity relationships', mins: 120,
      what: '@OneToMany/@ManyToOne/@ManyToMany/@OneToOne, owning side, mappedBy, cascade, orphanRemoval, fetch LAZY vs EAGER, join tables.',
      why: 'Real data is related: users→orders→items. Getting relationships right is core backend skill.',
      subs: ['ManyToOne: many orders belong to one user (FK side)', 'OneToMany with mappedBy (inverse side)', 'ManyToMany with @JoinTable (students↔courses)', 'CascadeType and orphanRemoval meaning', 'FetchType.LAZY default for collections; EAGER dangers', 'Bidirectional sync helper methods (addOrder)', '@JsonManagedReference or DTOs to avoid infinite JSON loops'],
      concepts: [['Owning side', 'Side with the foreign key controls the DB. mappedBy marks the non-owning side.'], ['Lazy loading', 'Related data loads on first access, inside a transaction/session. Outside → LazyInitializationException.']],
      code: `@Entity
public class Order {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;
}

@Entity
public class User {
    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Order> orders = new ArrayList<>();
}`,
      mistakes: ['EAGER everywhere → performance collapse', 'Forgetting mappedBy → extra join table created', 'Returning bidirectional entities as JSON → infinite recursion'],
      interview: [['mappedBy purpose?', 'Declares the inverse side of a bidirectional relation so JPA does not create an extra join table; FK lives on the owning side.']],
      resources: [['Hibernate associations', 'https://docs.jboss.org/hibernate/orm/current/userguide/html_single/Hibernate_User_Guide.html'], yt('jpa onetomany manytoone mappedby explained')],
      task: 'Blog model: User 1—N Post, Post N—M Tag. Persist and fetch with DTOs.',
      problems: [{ level: 'Hard', q: 'Deleting a User should delete their Orders but not shared Tags. Cascade setup?', solution: '@OneToMany(mappedBy="user", cascade=CascadeType.ALL, orphanRemoval=true)\nprivate List<Order> orders;\n// Tags: @ManyToMany without CascadeType.REMOVE' }],
      quiz: { q: 'Default fetch for @OneToMany?', options: ['EAGER', 'LAZY', 'None', 'Depends on DB'], answer: 1, explain: 'Collections default LAZY; @ManyToOne/@OneToOne default EAGER (often change to LAZY).' } }),

    topic({ id: 'repositories', title: 'Repositories & derived queries', mins: 75,
      what: 'CrudRepository/JpaRepository methods, derived query naming (findByEmailAndActiveTrue), Optional returns, exists/count, sorting and paging in repositories.',
      why: 'Most queries need zero SQL/JPQL — method names become queries. Huge productivity, common interview topic.',
      subs: ['save, findById, findAll, deleteById, count, existsById', 'Derived: findByNameContainingIgnoreCase', 'findByPriceBetween, findByStatusIn, OrderByCreatedAtDesc', 'Return Optional<T>, List<T>, Page<T>', 'existsByEmail for uniqueness checks', 'Custom repository fragment awareness'],
      concepts: [['Derived query', 'Spring parses method name into query: findBy + property + condition keywords.'], ['Optional return', 'findByEmail returns Optional<User> — absence handled explicitly.']],
      code: `public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    List<User> findByNameContainingIgnoreCase(String name);
    boolean existsByEmail(String email);
    Page<User> findByActiveTrue(Pageable pageable);
}`,
      mistakes: ['Huge derived names instead of @Query when complex', 'findById().get() without presence check'],
      interview: [['How does Spring implement repository interfaces?', 'At runtime it creates a proxy implementing your interface, generating queries from method names or @Query.']],
      resources: [['Spring Data JPA reference', 'https://docs.spring.io/spring-data/jpa/reference/'], yt('spring data jpa derived query methods findby')],
      task: 'Add search, filter-by-status and exists checks to Todo repository using derived queries only.',
      problems: [{ level: 'Easy', q: 'Find products in a category with price less than X, cheapest first.', solution: 'List<Product> findByCategoryAndPriceLessThanOrderByPriceAsc(String category, double price);' }],
      quiz: { q: 'findByEmailAndActiveTrue means...', options: ['Two queries', 'WHERE email=? AND active=true', 'OR condition', 'Join'], answer: 1, explain: 'Derived name parsing: And joins conditions.' } }),

    topic({ id: 'jpql', title: 'JPQL, native queries & projections', mins: 75,
      what: '@Query with JPQL (entity-based) vs native SQL, named parameters, modifying queries, DTO projections, Specifications for dynamic filters.',
      why: 'Derived queries hit limits; JPQL gives control while staying DB-portable.',
      subs: ['JPQL selects entities, not tables: SELECT u FROM User u', '@Query with :named parameters', '@Modifying + @Transactional for UPDATE/DELETE', 'Native query when SQL-specific features needed', 'Interface/DTO projections for partial data', 'Specifications/Criteria for dynamic search filters (awareness)'],
      concepts: [['JPQL vs SQL', 'JPQL uses entity/field names; Hibernate translates to SQL for your DB dialect.'], ['Projection', 'Fetch only needed columns into a DTO — less data, no entity overhead.']],
      code: `@Query("SELECT u FROM User u WHERE u.email = :email")
Optional<User> findByEmailJpql(@Param("email") String email);

@Query(value = "SELECT * FROM users WHERE YEAR(created_at) = :year",
       nativeQuery = true)
List<User> findByYear(@Param("year") int year);`,
      mistakes: ['Writing table/column names in JPQL', 'Forgetting @Modifying on update queries', 'String-concatenating parameters (injection) instead of binding'],
      interview: [['JPQL vs native query?', 'JPQL is portable and entity-oriented; native uses raw SQL for DB-specific features but ties you to that DB.']],
      resources: [['Spring Data @Query', 'https://docs.spring.io/spring-data/jpa/reference/jpa/query-methods.html'], yt('jpql query annotation spring data jpa')],
      task: 'Write JPQL: top 5 users by order count; orders between dates; bulk deactivate old users.',
      problems: [{ level: 'Medium', q: 'JPQL: posts with tag name = :tag, newest first.', solution: '@Query("SELECT p FROM Post p JOIN p.tags t WHERE t.name = :tag ORDER BY p.createdAt DESC")\nList<Post> findByTag(@Param("tag") String tag);' }],
      quiz: { q: 'JPQL FROM clause uses...', options: ['Table name', 'Entity class name', 'Column name', 'Schema name'], answer: 1, explain: 'Entities and fields, translated to SQL by Hibernate.' } }),

    topic({ id: 'transactions', title: 'Transactions & @Transactional', mins: 90,
      what: 'ACID, transaction boundaries at service layer, rollback rules (unchecked vs checked), propagation basics, readOnly optimization.',
      why: 'Money/order flows must be all-or-nothing. Transaction bugs corrupt data silently.',
      subs: ['ACID in plain words with bank transfer example', '@Transactional on service methods (not controllers)', 'Rollback on RuntimeException; checked exceptions commit by default', 'rollbackFor to change that', 'Propagation REQUIRED (default) vs REQUIRES_NEW awareness', 'readOnly=true for query methods', 'Self-invocation trap (proxy) revisited'],
      concepts: [['Atomicity', 'Transfer debit+credit both happen or neither does.'], ['Dirty checking', 'Inside a transaction, changing a managed entity auto-saves at commit — no save() call needed.']],
      code: `@Service
public class TransferService {
    @Transactional
    public void transfer(Long fromId, Long toId, double amount) {
        Account from = repo.findById(fromId).orElseThrow();
        Account to = repo.findById(toId).orElseThrow();
        from.debit(amount);   // throws if insufficient -> rollback
        to.credit(amount);
    } // commit here
}`,
      mistakes: ['@Transactional on controller or private method', 'Catching exception inside and expecting rollback', 'Long transactions holding connections during external API calls'],
      interview: [['When does rollback happen by default?', 'On unchecked (RuntimeException/Error). Checked exceptions commit unless rollbackFor is set.']],
      resources: [['Spring transactions', 'https://docs.spring.io/spring-framework/reference/data-access/transaction.html'], yt('transactional spring boot rollback explained')],
      task: 'Bank transfer demo: force failure mid-transfer, prove balances unchanged.',
      problems: [{ level: 'Hard', q: 'Method saves user, throws checked IOException, user still saved. Why? Fix?', solution: 'Checked exceptions do not roll back by default.\nFix: @Transactional(rollbackFor = Exception.class)' }],
      quiz: { q: 'Best layer for @Transactional?', options: ['Controller', 'Service', 'Repository only', 'Entity'], answer: 1, explain: 'Service layer defines business transaction boundaries.' } }),

    topic({ id: 'nplus1', title: 'N+1, auditing, migrations & performance', mins: 90,
      what: 'Detect N+1 with show-sql, fix with JOIN FETCH/@EntityGraph/@BatchSize, auditing fields, Flyway migrations, connection pooling (HikariCP).',
      why: 'The difference between a demo and a production backend. Interviewers love N+1.',
      subs: ['Reproduce N+1 and count queries in logs', 'JOIN FETCH in JPQL', '@EntityGraph on repository methods', 'DTO projections to avoid entity graphs', '@CreatedDate/@LastModifiedDate auditing', 'Flyway: V1__init.sql versioned migrations', 'HikariCP pool size basics'],
      concepts: [['JOIN FETCH', 'Loads parent + children in one query instead of lazy per-row queries.'], ['Migration discipline', 'Schema changes are versioned scripts reviewed in Git, applied identically everywhere.']],
      code: `@Query("SELECT u FROM User u JOIN FETCH u.orders WHERE u.id = :id")
Optional<User> findWithOrders(@Param("id") Long id);

// or
@EntityGraph(attributePaths = "orders")
List<User> findAllWithOrders();`,
      mistakes: ['Fixing N+1 with EAGER (moves the problem, often worse)', 'Editing production DB by hand instead of migrations'],
      interview: [['What is N+1 and fixes?', '1 query for parents + N lazy queries for children. Fix: JOIN FETCH, EntityGraph, batch fetching, or DTO projection.']],
      resources: [['Hibernate performance', 'https://docs.jboss.org/hibernate/orm/current/userguide/html_single/Hibernate_User_Guide.html'], yt('n+1 problem jpa join fetch entitygraph')],
      task: 'Blog API: list posts with authors; count queries before/after JOIN FETCH.',
      problems: [{ level: 'Medium', q: '100 users each lazy-load orders in a loop. Query count? Fix in one line.', solution: '101 queries. Fix: JOIN FETCH u.orders in the repository query (1 query).' }],
      quiz: { q: 'Flyway scripts are named like...', options: ['init.sql', 'V1__create_users.sql', 'users_v1.txt', 'migration.xml'], answer: 1, explain: 'V{version}__{description}.sql, applied in order, checksum-tracked.' } }),
  ],
},
{
  id: 'p6', icon: '🔐', title: 'Phase 6 · Spring Security & JWT', weeks: 'Week 10', color: '#ef4444',
  tagline: 'Authentication, authorization, password hashing and JWT — the way real APIs protect users.',
  boss: [
    { q: 'Authentication vs authorization?', options: ['Same thing', 'AuthN = who you are, AuthZ = what you may do', 'AuthZ first always', 'Only for admins'], answer: 1, explain: 'Login proves identity; roles/permissions decide access.' },
    { q: 'Passwords should be stored...', options: ['Plain text', 'Encrypted reversibly', 'Hashed with BCrypt + salt', 'Base64'], answer: 2, explain: 'One-way adaptive hashing. Base64 is encoding, not security.' },
    { q: 'JWT is...', options: ['Encrypted database', 'Signed token carrying claims, verified without DB lookup', 'Session cookie only', 'Password'], answer: 1, explain: 'Header.payload.signature; server verifies signature + expiry. Payload is readable — no secrets inside.' },
  ],
  topics: [
    topic({ id: 'security-basics', title: 'Spring Security basics & filter chain', mins: 90,
      what: 'SecurityFilterChain bean, httpBasic/formLogin defaults, permitAll vs authenticated, stateless sessions for APIs, UserDetailsService.',
      why: 'Adding starter-security locks everything by default — understanding the filter chain unlocks it correctly.',
      subs: ['What happens when starter-security is added', 'SecurityFilterChain bean configuration (Boot 3 style)', 'requestMatchers: permit public, protect the rest', 'CSRF: disable for stateless token APIs, keep for cookie apps', 'SessionCreationPolicy.STATELESS', 'UserDetailsService loading users from DB'],
      concepts: [['Filter chain', 'Every request passes security filters (auth, authorization) before reaching controllers.'], ['Deny by default', 'Protect everything, explicitly permit public endpoints like /api/auth/**.']],
      code: `@Bean
SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
    http
        .csrf(csrf -> csrf.disable())
        .sessionManagement(s -> s.sessionCreationPolicy(STATELESS))
        .authorizeHttpRequests(auth -> auth
            .requestMatchers("/api/auth/**").permitAll()
            .anyRequest().authenticated());
    return http.build();
}`,
      mistakes: ['permitAll on /** "temporarily" and shipping it', 'Old WebSecurityConfigurerAdapter tutorials (removed in Boot 3)'],
      interview: [['How does Spring Security work?', 'Servlet filter chain intercepts requests; authentication filters establish identity in SecurityContext; authorization checks rules/roles.']],
      resources: [['Securing a Web Application', 'https://spring.io/guides/gs/securing-web'], yt('spring security filterchain spring boot 3 telusko')],
      task: 'Secure Todo API: /api/auth/** public, everything else requires auth (basic auth first).',
      problems: [{ level: 'Easy', q: 'Allow GET /api/products publicly, protect all other /api/**.', solution: '.authorizeHttpRequests(auth -> auth\n  .requestMatchers(HttpMethod.GET, "/api/products").permitAll()\n  .requestMatchers("/api/**").authenticated()\n  .anyRequest().permitAll())' }],
      quiz: { q: 'For JWT APIs, session policy is...', options: ['ALWAYS', 'STATELESS', 'NEVER', 'IF_REQUIRED'], answer: 1, explain: 'No server session; token carries identity each request.' } }),

    topic({ id: 'passwords-roles', title: 'Password hashing & roles', mins: 60,
      what: 'BCryptPasswordEncoder, register/login flow, roles vs authorities, hasRole/hasAuthority, @PreAuthorize method security.',
      why: 'Storing plain passwords is a career-ending mistake; role checks protect admin features.',
      subs: ['BCrypt: salt + adaptive cost, matches() to verify', 'Register: hash then save; Login: load + matches', 'Role naming: ROLE_ADMIN vs ADMIN in hasRole', '@EnableMethodSecurity + @PreAuthorize("hasRole(\'ADMIN\')")', 'URL rules vs method rules together'],
      concepts: [['Hashing vs encryption', 'Hashing is one-way; you verify by comparing hashes, never decrypt.'], ['Authority', 'Fine-grained permission string; roles are authorities with ROLE_ prefix.']],
      code: `@Bean
PasswordEncoder passwordEncoder() { return new BCryptPasswordEncoder(); }

// register
user.setPassword(passwordEncoder.encode(rawPassword));

// protect endpoint
@PreAuthorize("hasRole('ADMIN')")
@DeleteMapping("/{id}")
public void delete(@PathVariable Long id) { ... }`,
      mistakes: ['Comparing passwords with equals on plain text', 'hasRole("ROLE_ADMIN") double prefix confusion'],
      interview: [['Why BCrypt over SHA-256?', 'BCrypt is slow by design with salt and tunable cost, resisting brute force; SHA-256 is fast, ideal for attackers.']],
      resources: [['Spring Security passwords', 'https://docs.spring.io/spring-security/reference/features/authentication/password-storage.html'], yt('bcrypt password encoder spring security roles')],
      task: 'Add register/login with BCrypt to Todo API; admin-only delete endpoint.',
      problems: [{ level: 'Easy', q: 'Check raw password against stored hash.', solution: 'boolean ok = passwordEncoder.matches(rawPassword, user.getPassword());' }],
      quiz: { q: 'hasRole("ADMIN") checks authority...', options: ['ADMIN', 'ROLE_ADMIN', 'admin', 'ROLE:ADMIN'], answer: 1, explain: 'hasRole adds ROLE_ prefix automatically.' } }),

    topic({ id: 'jwt', title: 'JWT authentication end-to-end', mins: 150,
      what: 'Token structure, signing with secret, login issuing token, OncePerRequestFilter validating token, SecurityContext, expiry and refresh-token awareness.',
      why: 'JWT is the standard for React + Spring Boot apps and a guaranteed interview topic.',
      subs: ['JWT parts: header.payload.signature (Base64URL)', 'Claims: subject (email), roles, issuedAt, expiration', 'Generate token on login with secret key (env var)', 'Auth filter: read Authorization: Bearer, validate, set authentication', 'Expired/invalid token → 401 JSON response', 'Access token short life; refresh token concept', 'Never put password/sensitive data in payload'],
      concepts: [['Stateless auth', 'Server verifies signature each request; no session storage, scales horizontally.'], ['Signature ≠ encryption', 'Anyone can read payload; signature only proves it was not tampered with.']],
      code: `// Login success -> issue token
String token = Jwts.builder()
    .subject(user.getEmail())
    .claim("roles", user.getRoles())
    .issuedAt(new Date())
    .expiration(new Date(System.currentTimeMillis() + 3600_000))
    .signWith(secretKey)
    .compact();

// Client sends: Authorization: Bearer <token>`,
      mistakes: ['Hardcoded weak secret in Git', 'Very long token expiry with no refresh strategy', 'Storing JWT in localStorage without knowing XSS trade-offs (discuss httpOnly cookies)'],
      interview: [['JWT vs session?', 'Session: server state, easy revoke, cookie-based. JWT: stateless, scalable, harder to revoke before expiry; good for APIs/mobile.'], ['How to logout with JWT?', 'Client deletes token; server-side blacklist/denylist or short expiry + refresh rotation for real revocation.']],
      resources: [['JWT introduction', 'https://jwt.io/introduction'], yt('jwt authentication spring boot 3 security filter')],
      task: 'Full JWT flow on Todo/Blog API + React login storing token and sending header.',
      problems: [{ level: 'Hard', q: 'Token valid but user deleted from DB. What should filter do?', solution: 'Load user in filter; if not found, do not set authentication -> 401.\nAlternatively trust claims only for low-risk APIs, but DB check is safer.' }],
      quiz: { q: 'JWT payload is...', options: ['Encrypted', 'Readable Base64URL, integrity-protected by signature', 'Hidden', 'Hashed'], answer: 1, explain: 'Readable by anyone — never store secrets in claims.' } }),

    topic({ id: 'cors-oauth', title: 'CORS, CSRF & OAuth2 awareness', mins: 60,
      what: 'CORS config with security, CSRF when cookies are used, OAuth2/OIDC login with Google concept, and security headers basics.',
      why: 'Your React frontend on another origin needs CORS; "Login with Google" is OAuth2 — know the flow even if you implement later.',
      subs: ['CorsConfigurationSource bean with allowed origins/methods', 'Allow credentials only with specific origins', 'CSRF tokens for cookie/session apps', 'OAuth2 authorization code flow in 5 steps', 'OIDC id_token vs access_token', 'Security headers: X-Content-Type-Options, frame options'],
      concepts: [['Preflight', 'Browser sends OPTIONS first for requests with Authorization/custom headers; server must allow it.'], ['OAuth2 roles', 'Resource owner (user), client (your app), authorization server (Google), resource server (your API).']],
      code: `@Bean
CorsConfigurationSource corsConfigurationSource() {
    CorsConfiguration config = new CorsConfiguration();
    config.setAllowedOrigins(List.of("http://localhost:5173"));
    config.setAllowedMethods(List.of("GET","POST","PUT","PATCH","DELETE"));
    config.setAllowedHeaders(List.of("*"));
    config.setAllowCredentials(true);
    var source = new UrlBasedCorsConfigurationSource();
    source.registerCorsConfiguration("/**", config);
    return source;
}`,
      mistakes: ['allowedOrigins("*") + allowCredentials(true) — browsers reject it', 'Disabling CSRF in a cookie-based app'],
      interview: [['When is CSRF protection needed?', 'When auth uses cookies the browser sends automatically. Pure Bearer-token APIs are not CSRF-vulnerable the same way.']],
      resources: [['Spring Security OAuth2', 'https://docs.spring.io/spring-security/reference/servlet/oauth2/index.html'], yt('oauth2 login google spring boot cors csrf explained')],
      task: 'Configure CORS for localhost:5173 + your Vercel domain; test from React.',
      problems: [{ level: 'Medium', q: 'React app gets CORS error only on POST with Authorization header. Why?', solution: 'Non-simple request triggers preflight OPTIONS; security/CORS config must permit OPTIONS and the Authorization header. Configure CorsConfigurationSource and http.cors().' }],
      quiz: { q: 'OAuth2 flow for web login is...', options: ['Password grant', 'Authorization code flow', 'Implicit only', 'Client credentials'], answer: 1, explain: 'Authorization code (+ PKCE) is the modern standard.' } }),
  ],
},
{
  id: 'p7', icon: '🧪', title: 'Phase 7 · Testing & Production', weeks: 'Week 11', color: '#14b8a6',
  tagline: 'Tests, API docs, Docker and deployment — turn projects into portfolio-grade, job-ready work.',
  boss: [
    { q: 'Unit test should...', options: ['Need full DB', 'Test one class with mocks, fast', 'Start whole app', 'Test only UI'], answer: 1, explain: 'Mock dependencies (Mockito), test logic in isolation.' },
    { q: 'Actuator /health is used for...', options: ['Styling', 'Load balancer / monitoring health checks', 'Login', 'Migrations'], answer: 1, explain: 'Health endpoint tells platforms if the app is alive/ready.' },
    { q: 'Docker image vs container?', options: ['Same', 'Image = blueprint, container = running instance', 'Container is a file', 'Image runs code'], answer: 1, explain: 'Build image once, run containers anywhere consistently.' },
  ],
  topics: [
    topic({ id: 'junit-mockito', title: 'JUnit 5 & Mockito', mins: 90,
      what: 'Test structure (given/when/then), assertions, @Mock/@InjectMocks, when/thenReturn, verify, testing service layer logic and exceptions.',
      why: 'Companies filter by testing skill. Your projects with tests stand out from tutorial copies.',
      subs: ['@Test, assertEquals/assertThrows/assertTrue', '@BeforeEach setup', 'Mock repository, inject into service', 'Stubbing: when(repo.findById(1L)).thenReturn(...)', 'verify(repo).save(...) interactions', 'Test naming: shouldReturnUserWhenIdExists'],
      concepts: [['Mock vs stub vs spy', 'Mock: fake object; stubbing defines answers; verify checks calls; spy wraps real object.'], ['Test pyramid', 'Many fast unit tests, fewer integration, very few E2E.']],
      code: `@ExtendWith(MockitoExtension.class)
class UserServiceTest {
    @Mock UserRepository repo;
    @InjectMocks UserService service;

    @Test
    void shouldThrowWhenUserMissing() {
        when(repo.findById(99L)).thenReturn(Optional.empty());
        assertThrows(ResourceNotFoundException.class,
                     () -> service.getById(99L));
    }
}`,
      mistakes: ['Testing getters/setters and framework code', 'Mocks returning null causing NPE — stub properly', 'One test asserting 10 unrelated things'],
      interview: [['Mock vs real DB in unit tests?', 'Unit tests mock collaborators for speed/isolation; integration tests verify real wiring with test DB/Testcontainers.']],
      resources: [['JUnit 5 user guide', 'https://junit.org/junit5/docs/current/user-guide/'], yt('junit 5 mockito spring boot service test')],
      task: 'Write 8+ service tests for Blog/Todo: success, not-found, duplicate, validation paths.',
      problems: [{ level: 'Medium', q: 'Stub repo.existsByEmail to true; assert register throws conflict.', solution: 'when(repo.existsByEmail("a@b.com")).thenReturn(true);\nassertThrows(DuplicateException.class,\n  () -> service.register(req));\nverify(repo, never()).save(any());' }],
      quiz: { q: '@InjectMocks does...', options: ['Creates mocks', 'Creates instance and injects @Mock fields into it', 'Starts Spring', 'Mocks static'], answer: 1, explain: 'It builds the class under test with mocks injected.' } }),

    topic({ id: 'integration-tests', title: 'Integration tests: MockMvc & Testcontainers', mins: 90,
      what: '@WebMvcTest for controllers, @SpringBootTest full context, MockMvc requests/assertions, H2 vs Testcontainers MySQL/Postgres.',
      why: 'Proves layers work together: JSON, validation, security, DB mapping.',
      subs: ['@WebMvcTest + @MockBean service', 'MockMvc: perform(get/post), status(), jsonPath()', '@SpringBootTest with random port', 'Test profile with H2 or Testcontainers', '@WithMockUser for secured endpoints'],
      concepts: [['Slice tests', '@WebMvcTest loads only web layer — fast. @DataJpaTest loads only JPA.'], ['Testcontainers', 'Real DB in Docker for tests; catches dialect-specific bugs H2 misses.']],
      code: `@WebMvcTest(UserController.class)
class UserControllerTest {
    @Autowired MockMvc mockMvc;
    @MockBean UserService service;

    @Test
    void getUserReturns200() throws Exception {
        when(service.getById(1L)).thenReturn(new UserResponse(1L, "Jaimin", "j@x.com"));
        mockMvc.perform(get("/api/users/1"))
               .andExpect(status().isOk())
               .andExpect(jsonPath("$.name").value("Jaimin"));
    }
}`,
      mistakes: ['@SpringBootTest for everything (slow suite)', 'Tests depending on execution order/shared data'],
      interview: [['@WebMvcTest vs @SpringBootTest?', 'Slice vs full context: speed and focus vs complete integration confidence.']],
      resources: [['Spring testing docs', 'https://docs.spring.io/spring-boot/reference/testing/index.html'], yt('mockmvc webmvctest spring boot testcontainers')],
      task: 'Controller tests for CRUD + validation error + 404; one full integration test with H2.',
      problems: [{ level: 'Medium', q: 'Assert POST with invalid email returns 400 and field error.', solution: 'mockMvc.perform(post("/api/users")\n    .contentType(APPLICATION_JSON)\n    .content("{\\"name\\":\\"A\\",\\"email\\":\\"bad\\",\\"password\\":\\"12345678\\"}"))\n  .andExpect(status().isBadRequest());' }],
      quiz: { q: 'jsonPath("$.name") asserts...', options: ['Header', 'JSON field name in body', 'Status', 'Cookie'], answer: 1, explain: 'JSONPath queries the response body.' } }),

    topic({ id: 'swagger-actuator', title: 'Swagger/OpenAPI & Actuator', mins: 60,
      what: 'springdoc-openapi UI, documenting endpoints/DTOs, JWT auth in Swagger, Actuator health/info/metrics and securing actuator endpoints.',
      why: 'Interactive API docs impress reviewers and help frontend devs; actuator is production monitoring basics.',
      subs: ['Add springdoc-openapi-starter-webmvc-ui', 'Swagger UI at /swagger-ui.html', '@Operation/@Schema annotations where useful', 'Authorize button for Bearer JWT in Swagger', 'Actuator: /actuator/health, info, metrics', 'Expose only health/info publicly; secure the rest'],
      concepts: [['OpenAPI', 'Standard spec describing your API; Swagger UI renders it interactively.'], ['Liveness vs readiness', 'Health groups tell platforms: alive? ready for traffic?']],
      code: `# application.yml
management:
  endpoints:
    web:
      exposure:
        include: health,info
  endpoint:
    health:
      show-details: when-authorized`,
      mistakes: ['Exposing all actuator endpoints publicly (env, heapdump leaks)', 'Swagger enabled with try-it-out in production without thought'],
      interview: [['What is Actuator?', 'Production-ready features: health, metrics, info, environment — via HTTP/JMX endpoints you control.']],
      resources: [['springdoc-openapi', 'https://springdoc.org/'], yt('swagger openapi spring boot 3 springdoc actuator')],
      task: 'Add Swagger + JWT authorize to Blog API; screenshot docs for README.',
      problems: [{ level: 'Easy', q: 'Custom health info: app name/version in /actuator/info.', solution: 'info:\n  app:\n    name: Blog API\n    version: 1.0.0\n# expose info endpoint' }],
      quiz: { q: 'Default Swagger UI path (springdoc)?', options: ['/docs', '/swagger-ui.html', '/api-docs-ui', '/openapi'], answer: 1, explain: '/swagger-ui.html redirects to the UI; spec at /v3/api-docs.' } }),

    topic({ id: 'docker-deploy', title: 'Docker & deployment', mins: 120,
      what: 'Dockerfile for Boot jar (multi-stage), docker compose with MySQL, environment config, deploying to Render/Railway/AWS basics, CI with GitHub Actions.',
      why: 'A live URL beats localhost screenshots. Deployment skill is expected even for juniors now.',
      subs: ['Dockerfile: build stage (Maven) + runtime stage (JRE)', '.dockerignore; layered jars awareness', 'docker compose: app + mysql + volumes + env', 'Config via environment variables in containers', 'Deploy: Render/Railway from GitHub/Docker', 'GitHub Actions: build + test on push', 'Health check endpoint for platform'],
      concepts: [['Multi-stage build', 'Final image contains only JRE + jar, not Maven/source — smaller and safer.'], ['12-factor config', 'Config in environment, same image promotes dev→prod.']],
      code: `FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app
COPY . .
RUN mvn -q clean package -DskipTests

FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]`,
      mistakes: ['Running as root in container (use non-root user)', 'Baking secrets into image', 'No .dockerignore → huge build context'],
      interview: [['Why Docker for Spring Boot?', 'Consistent runtime everywhere, easy scaling/CI-CD, isolates dependencies; fat jar + JRE image is simple to ship.']],
      resources: [['Spring Boot Docker guide', 'https://spring.io/guides/gs/spring-boot-docker'], yt('dockerize spring boot app docker compose mysql deploy render')],
      task: 'Dockerize Blog API with compose (app+MySQL), deploy free tier, add live link + Swagger to README.',
      problems: [{ level: 'Medium', q: 'Compose service for MySQL 8 with DB blogdb and persistent volume.', solution: 'services:\n  db:\n    image: mysql:8\n    environment:\n      MYSQL_DATABASE: blogdb\n      MYSQL_ROOT_PASSWORD: ${DB_PASS}\n    volumes:\n      - db-data:/var/lib/mysql\nvolumes:\n  db-data:' }],
      quiz: { q: 'Multi-stage build benefit?', options: ['Faster code', 'Smaller final image without build tools', 'No jar needed', 'Auto scaling'], answer: 1, explain: 'Runtime image stays lean and secure.' } }),
  ],
},
{
  id: 'p8', icon: '👑', title: 'Phase 8 · Advanced & Beyond', weeks: 'Week 12+', color: '#f97316',
  tagline: 'After a solid monolith + job applications: caching, messaging, microservices and Spring AI.',
  boss: [
    { q: 'Cache is best for...', options: ['Write-heavy unique data', 'Read-heavy, rarely changing data', 'Passwords', 'Transactions'], answer: 1, explain: 'Cache hot reads; invalidate on writes. Measure before adding.' },
    { q: 'Kafka/RabbitMQ mainly enable...', options: ['Styling', 'Async communication between services', 'Faster SQL', 'Authentication'], answer: 1, explain: 'Events/messages decouple producers and consumers.' },
    { q: 'Microservices first step?', options: ['Split everything day one', 'Build a good modular monolith, split when needed', 'No database', 'Skip tests'], answer: 1, explain: 'Monolith-first avoids distributed-systems pain until scale/team demands it.' },
  ],
  topics: [
    topic({ id: 'caching', title: 'Caching with Redis', mins: 75,
      what: '@Cacheable/@CacheEvict, Redis as cache store, TTL strategy, cache stampede and invalidation thinking.',
      why: 'Performance skill that shows maturity — when measured, not guessed.',
      subs: ['Enable caching + Redis starter + compose Redis', '@Cacheable on read methods with key design', '@CacheEvict/@CachePut on writes', 'TTL per cache', 'Serialize DTOs, not entities', 'Measure hit ratio and latency before/after'],
      concepts: [['Cache invalidation', 'Hardest part: stale data after updates. Evict on write, TTL as safety net.'], ['Where cache helps', 'Expensive queries/computations, read-heavy reference data.']],
      code: `@Cacheable(value = "products", key = "#id")
public ProductResponse getById(Long id) { ... }

@CacheEvict(value = "products", key = "#id")
public ProductResponse update(Long id, UpdateRequest req) { ... }`,
      mistakes: ['Caching everything without measuring', 'No TTL → stale forever', 'Caching user-specific data under shared keys (data leak)'],
      interview: [['@Cacheable vs @CachePut?', 'Cacheable skips method on hit; CachePut always runs and updates cache.']],
      resources: [['Spring cache docs', 'https://docs.spring.io/spring-framework/reference/integration/cache.html'], yt('redis cache spring boot cacheable')],
      task: 'Cache product reads in e-commerce API; log query count before/after.',
      problems: [{ level: 'Medium', q: 'Cache key must include userId for a per-user dashboard. Why and how?', solution: '@Cacheable(value="dashboard", key="#userId")\nShared key would serve one user\'s data to another.' }],
      quiz: { q: 'On update, correct annotation?', options: ['@Cacheable', '@CacheEvict', '@Transactional', '@Async'], answer: 1, explain: 'Evict stale entry so next read reloads fresh data.' } }),

    topic({ id: 'messaging', title: 'Messaging: Kafka / RabbitMQ', mins: 90,
      what: 'Async events, producer/consumer, topics/queues, at-least-once delivery, idempotent consumers, when messaging beats REST calls.',
      why: 'Order placed → email, invoice, inventory: events decouple services and absorb spikes.',
      subs: ['Sync REST vs async messaging trade-offs', 'Kafka: topic, partition, consumer group, offset', 'RabbitMQ: exchange, queue, routing key', 'Spring Kafka/Rabbit listener annotations', 'Idempotency: same event twice must be safe', 'Dead-letter queue for poison messages'],
      concepts: [['At-least-once', 'Duplicates happen; design consumers to be idempotent (check processed IDs).'], ['Eventual consistency', 'Other services update slightly later; UI/business must tolerate it.']],
      code: `// Producer
kafkaTemplate.send("order-events", orderId.toString(), event);

// Consumer
@KafkaListener(topics = "order-events", groupId = "email-service")
public void onOrder(OrderEvent event) {
    emailService.sendConfirmation(event);
}`,
      mistakes: ['Expecting exactly-once without design', 'Huge payloads in events instead of IDs + fetch', 'No DLQ/retry strategy'],
      interview: [['Kafka vs RabbitMQ?', 'Kafka: durable event log, high throughput, replay. RabbitMQ: flexible routing, task queues, lower latency patterns.']],
      resources: [['Spring Kafka docs', 'https://docs.spring.io/spring-kafka/reference/'], yt('kafka spring boot producer consumer explained')],
      task: 'Order API publishes event; separate listener logs/sends fake email. Test duplicate delivery.',
      problems: [{ level: 'Hard', q: 'Consumer crashes after sending email but before offset commit. Result? Mitigation?', solution: 'Redelivery -> duplicate email (at-least-once).\nMitigate: store processed event IDs, check before sending (idempotency).' }],
      quiz: { q: 'Consumer group purpose?', options: ['Styling', 'Parallel consumption + load balancing partitions', 'Encryption', 'Caching'], answer: 1, explain: 'Partitions distribute across group members; each message processed by one member.' } }),

    topic({ id: 'microservices', title: 'Microservices & Spring Cloud', mins: 120,
      what: 'Service boundaries, API Gateway, service discovery (Eureka), config server, inter-service calls (WebClient/Feign), resilience (Resilience4j), distributed tracing awareness.',
      why: 'Large companies run microservices; understanding the patterns (and costs) is senior-track knowledge.',
      subs: ['Modular monolith first; split by business capability', 'API Gateway: single entry, routing, auth, rate limit', 'Eureka discovery + load balancing', 'Central config with Spring Cloud Config', 'Feign/WebClient service calls with timeouts', 'Circuit breaker + retry + fallback (Resilience4j)', 'Database per service; saga awareness'],
      concepts: [['Distributed cost', 'Network failures, eventual consistency, observability and deployment complexity multiply.'], ['Circuit breaker', 'Fail fast when a dependency is down instead of cascading thread exhaustion.']],
      code: `@FeignClient(name = "inventory-service")
public interface InventoryClient {
    @GetMapping("/api/inventory/{productId}")
    StockResponse getStock(@PathVariable Long productId);
}`,
      mistakes: ['Microservices for a 2-person CRUD app', 'Shared database between services (coupling in disguise)', 'No timeouts on inter-service calls'],
      interview: [['Monolith vs microservices?', 'Monolith: simple deploy/transactions, scale as one. Microservices: independent scale/deploy/teams, but distributed complexity. Choose by team/scale needs.']],
      resources: [['Spring Cloud', 'https://spring.io/projects/spring-cloud'], yt('microservices spring boot spring cloud eureka gateway telusko')],
      task: 'Split e-commerce into product + order services with gateway; keep it small and documented.',
      problems: [{ level: 'Hard', q: 'Order service calls payment service which hangs 30s. Protections?', solution: 'Timeouts (2s), circuit breaker, bulkhead thread pool, fallback response, async event for non-critical parts.' }],
      quiz: { q: 'API Gateway role?', options: ['Database', 'Single entry point: routing, auth, rate limiting', 'Compiler', 'Cache only'], answer: 1, explain: 'Clients call gateway; it routes to services.' } }),

    topic({ id: 'spring-ai', title: 'Spring AI introduction', mins: 75,
      what: 'ChatClient, prompts, structured output, embeddings + vector store, RAG concept, tool/function calling awareness.',
      why: 'You wanted Spring AI in your Java full-stack path — it is a differentiator when core Boot is solid.',
      subs: ['Add Spring AI starter + API key via env', 'ChatClient prompt → response', 'Structured output mapping to Java records', 'Embeddings and vector similarity search', 'RAG: retrieve docs → augment prompt → answer', 'Cost/latency/rate-limit awareness'],
      concepts: [['RAG', 'Ground LLM answers in your documents: embed, retrieve relevant chunks, include in prompt.'], ['Structured output', 'Ask model for JSON matching a record; validate before use.']],
      code: `@RestController
class AiController {
    private final ChatClient chat;
    AiController(ChatClient.Builder builder) { this.chat = builder.build(); }

    @GetMapping("/api/ai/ask")
    String ask(@RequestParam String q) {
        return chat.prompt(q).call().content();
    }
}`,
      mistakes: ['API key in code/Git', 'Trusting LLM output without validation', 'Sending private user data to external models carelessly'],
      interview: [['What is RAG?', 'Retrieval-Augmented Generation: fetch relevant documents via embeddings and supply them as context so answers use your data.']],
      resources: [['Spring AI docs', 'https://docs.spring.io/spring-ai/reference/'], yt('spring ai tutorial chatclient rag')],
      task: 'Add /api/ai/summarize to Blog API; then a mini RAG over your own notes.',
      problems: [{ level: 'Medium', q: 'Get product description as structured record from LLM.', solution: 'record Description(String title, String summary, List<String> tags) {}\nDescription d = chat.prompt(prompt).call().entity(Description.class);' }],
      quiz: { q: 'Embeddings are...', options: ['Images', 'Numeric vectors capturing meaning for similarity search', 'Passwords', 'SQL joins'], answer: 1, explain: 'Similar meaning → nearby vectors; basis of semantic search/RAG.' } }),

    topic({ id: 'websockets-graphql', title: 'WebSockets, GraphQL & scheduling', mins: 75,
      what: 'Real-time updates with STOMP WebSockets, GraphQL schema/resolvers vs REST, @Scheduled jobs and @Async processing.',
      why: 'Chat/notifications, flexible queries and background jobs appear in real product work.',
      subs: ['WebSocket + STOMP topics and user destinations', '@MessageMapping handlers', 'GraphQL: schema, Query/Mutation, @QueryMapping', 'N+1 in GraphQL and batch loading awareness', '@Scheduled cron jobs', '@Async with thread pool config'],
      concepts: [['Push vs poll', 'WebSocket pushes updates instantly; polling wastes requests and adds delay.'], ['GraphQL trade-off', 'Client asks exact fields; caching and complexity control get harder.']],
      code: `@Scheduled(cron = "0 0 9 * * *") // daily 9 AM
public void sendDailyReport() { ... }

@Async
public CompletableFuture<Void> processReport(Long id) { ... }`,
      mistakes: ['@Async self-invocation (proxy trap again)', 'Scheduled job running on every instance in cluster without lock'],
      interview: [['REST vs GraphQL?', 'REST: resource endpoints, HTTP caching. GraphQL: single endpoint, client-shaped responses, schema-typed.']],
      resources: [['Spring GraphQL', 'https://spring.io/projects/spring-graphql'], yt('websocket spring boot stomp graphql spring boot')],
      task: 'Add live notification on new order via WebSocket; nightly cleanup @Scheduled job.',
      problems: [{ level: 'Easy', q: 'Run a job every 5 minutes.', solution: '@Scheduled(fixedRate = 5 * 60 * 1000)\npublic void job() { ... }\n// plus @EnableScheduling on config/main class' }],
      quiz: { q: '@EnableScheduling is required for...', options: ['REST', '@Scheduled methods to run', 'JPA', 'Security'], answer: 1, explain: 'Without it, scheduled methods never fire.' } }),
  ],
},
]

export const PROJECTS = [
  { id: 'proj-todo', icon: '✅', title: 'Todo / Notes REST API', phase: 'After Phase 4–5', level: 'Beginner',
    goal: 'CRUD API with DTOs, validation, global errors, pagination and MySQL persistence.',
    features: ['Create/read/update/delete todos', 'Filter by status, search by title', 'Pagination + sorting', 'Validation + consistent error JSON', 'Swagger docs'],
    steps: ['Generate project: Web, Validation, Data JPA, MySQL driver, Lombok (optional)', 'Todo entity + repository with derived queries', 'Service layer with not-found handling', 'Controller with DTO records + @Valid', 'Global exception handler', 'Test in Postman, write README with endpoints table'],
    stretch: ['Connect React frontend', 'Add due dates + overdue filter', 'Unit tests for service'] },
  { id: 'proj-blog', icon: '📝', title: 'Blog API with JWT & Roles', phase: 'After Phase 6', level: 'Intermediate',
    goal: 'Users register/login, write posts, comment; admins moderate. The classic portfolio backend.',
    features: ['Register/login with BCrypt + JWT', 'Posts CRUD (author-only edit/delete)', 'Comments + tags (ManyToMany)', 'Role-based access: USER / ADMIN', 'Search + pagination, JOIN FETCH to avoid N+1'],
    steps: ['User/Post/Comment/Tag entities and relationships', 'Auth endpoints + JWT filter + security config', 'Ownership checks in service layer', '@PreAuthorize admin endpoints', 'Swagger with Bearer authorize', 'Docker compose app + MySQL, deploy live'],
    stretch: ['Refresh tokens', 'Image upload (Cloudinary)', 'Redis cache for popular posts'] },
  { id: 'proj-library', icon: '📚', title: 'Library Management System', phase: 'After Phase 5', level: 'Intermediate',
    goal: 'Books, members, issue/return with due dates and fines — transaction-heavy business logic.',
    features: ['Book/member CRUD + search', 'Issue/return with stock checks in transactions', 'Overdue list + fine calculation', 'Member borrowing history'],
    steps: ['Model Book, Member, Loan entities', 'Issue flow in @Transactional service', 'Derived + JPQL queries for overdue loans', '@Scheduled daily overdue report'],
    stretch: ['Email reminders', 'Barcode/ISBN lookup API'] },
  { id: 'proj-ecommerce', icon: '🛒', title: 'E-commerce Backend', phase: 'After Phase 7', level: 'Advanced',
    goal: 'Products, cart, orders, payments-ready design. Your strongest resume project.',
    features: ['Product catalog with categories, search, filters', 'Cart + checkout creating orders transactionally', 'Order status flow: PLACED → PAID → SHIPPED → DELIVERED', 'JWT auth, admin product management', 'Tests, Docker, CI, live deployment'],
    steps: ['Product/Category/Order/OrderItem model', 'Cart service with stock validation', 'Checkout transaction: reserve stock + create order', 'Payment integration (Razorpay test mode) or mock', 'Order events → email listener (Phase 8)', 'GitHub Actions build/test, deploy, README with architecture diagram'],
    stretch: ['Redis product cache', 'Split into microservices', 'Spring AI product descriptions'] },
  { id: 'proj-jobportal', icon: '💼', title: 'Job Portal API (your story)', phase: 'Any time after Phase 6', level: 'Intermediate',
    goal: 'Companies post jobs, candidates apply — mirrors your own job search and your MERN job portal project, rebuilt in Spring Boot.',
    features: ['Company + candidate roles', 'Job posting, search by skill/location', 'Apply with resume link, application status tracking', 'Saved jobs'],
    steps: ['User roles: COMPANY / CANDIDATE / ADMIN', 'Job + Application entities', 'Search filters with Specifications', 'Status flow: APPLIED → SHORTLISTED → INTERVIEW → REJECTED'],
    stretch: ['Email alerts for matching jobs', 'Resume parsing with Spring AI'] },
]

export const ERRORS = [
  { name: 'NoSuchBeanDefinitionException', cause: 'Spring cannot find a bean of the required type: missing @Service/@Component, class outside component-scan package, or dependency not on classpath.',
    fix: 'Check annotation, package location (under main class package), and that the starter dependency exists. Read the "required a bean of type" line carefully.' },
  { name: 'NoUniqueBeanDefinitionException', cause: 'Two beans match one injection point (two implementations of an interface).',
    fix: 'Mark one @Primary, or inject with @Qualifier("beanName").' },
  { name: 'Whitelabel Error Page', cause: 'No handler for the URL (404) or an unhandled error, with no custom error handling.',
    fix: 'Check URL/mapping typos. For APIs add @RestControllerAdvice so errors return JSON, not the whitelabel page.' },
  { name: 'Port 8080 was already in use', cause: 'Another app (or old run of yours) is using the port.',
    fix: 'Stop the other process, or set server.port=8081 in application.properties.' },
  { name: 'LazyInitializationException', cause: 'Accessing lazy-loaded relation outside a transaction/session, often while serializing entity to JSON.',
    fix: 'Fetch inside @Transactional service, use JOIN FETCH/@EntityGraph, and return DTOs instead of entities.' },
  { name: 'CORS error in browser (works in Postman)', cause: 'Browser blocks cross-origin calls without server permission; preflight OPTIONS not allowed.',
    fix: 'Configure CorsConfigurationSource with your frontend origin, methods and headers; enable http.cors() in security config.' },
  { name: '401 Unauthorized on every request after adding Security', cause: 'starter-security secures everything by default; your permit rules or JWT filter are missing/misordered.',
    fix: 'Add SecurityFilterChain permitting /api/auth/**, register JWT filter before UsernamePasswordAuthenticationFilter, check token header format: Bearer <token>.' },
  { name: 'Failed to configure a DataSource', cause: 'JPA/JDBC starter present but no database driver or spring.datasource properties.',
    fix: 'Add MySQL/Postgres/H2 driver + url/username/password, or remove the data starter.' },
  { name: 'Circular dependency (BeanCurrentlyInCreationException)', cause: 'Bean A needs B, B needs A in constructors.',
    fix: 'Redesign: extract shared logic to a third bean, or use events. @Lazy is a band-aid, not a fix.' },
  { name: 'Table does not exist / Unknown column', cause: 'Entity mapping does not match DB schema; ddl-auto=validate caught drift.',
    fix: 'Compare @Table/@Column names with DB, run Flyway migration, or (learning only) ddl-auto=update.' },
  { name: 'MethodArgumentNotValidException → 400', cause: '@Valid DTO failed constraints. This is validation working correctly.',
    fix: 'Read field errors in response; handle in @RestControllerAdvice to return clean {field: message} map.' },
  { name: 'JWT signature does not match / expired', cause: 'Wrong secret, token tampered, or expiration passed; clock differences.',
    fix: 'Use one secret from env everywhere, check expiry duration, return clear 401 and let client re-login/refresh.' },
]

export const CHEATS = [
  { title: 'Core annotations', rows: [
    ['@SpringBootApplication', 'Main class: config + auto-config + component scan'],
    ['@RestController', 'API controller returning JSON'],
    ['@Service / @Repository / @Component', 'Bean stereotypes by layer'],
    ['@Configuration + @Bean', 'Manual bean definitions'],
    ['@Autowired', 'Inject dependency (prefer constructor, often implicit)'],
    ['@Value("${app.name}")', 'Inject a property value'],
    ['@Transactional', 'DB transaction boundary (service layer)'],
    ['@Valid', 'Trigger DTO validation'],
    ['@RestControllerAdvice', 'Global exception handling'],
    ['@PreAuthorize', 'Method-level security rule'],
  ]},
  { title: 'REST mapping', rows: [
    ['@GetMapping("/users/{id}")', 'Read one'],
    ['@PostMapping("/users")', 'Create → 201'],
    ['@PutMapping / @PatchMapping', 'Replace / partial update'],
    ['@DeleteMapping', 'Delete → 204'],
    ['@PathVariable', 'Value from URL path'],
    ['@RequestParam', 'Query string ?page=0&size=10'],
    ['@RequestBody', 'JSON body → DTO'],
    ['@RequestHeader', 'Header value (Authorization etc.)'],
  ]},
  { title: 'JPA relationships', rows: [
    ['@ManyToOne', 'Many orders → one user (FK here)'],
    ['@OneToMany(mappedBy=...)', 'Inverse side collection'],
    ['@ManyToMany + @JoinTable', 'Students ↔ courses'],
    ['@OneToOne', 'User ↔ profile'],
    ['FetchType.LAZY', 'Load on access (prefer)'],
    ['CascadeType.ALL', 'Propagate save/delete to children'],
    ['orphanRemoval=true', 'Delete child removed from collection'],
  ]},
  { title: 'HTTP status codes', rows: [
    ['200 OK', 'Success with body'],
    ['201 Created', 'POST created resource (+ Location)'],
    ['204 No Content', 'Success, no body (DELETE)'],
    ['400 Bad Request', 'Validation / malformed input'],
    ['401 Unauthorized', 'Not authenticated'],
    ['403 Forbidden', 'Authenticated, not allowed'],
    ['404 Not Found', 'Resource missing'],
    ['409 Conflict', 'Duplicate / state conflict'],
    ['500 Internal Server Error', 'Server bug — log it'],
  ]},
  { title: 'Derived query keywords', rows: [
    ['findByEmail', 'WHERE email = ?'],
    ['findByNameContainingIgnoreCase', 'LIKE %name% case-insensitive'],
    ['findByPriceBetween(a,b)', 'Range'],
    ['findByStatusIn(list)', 'IN clause'],
    ['findByActiveTrue', 'Boolean true'],
    ['OrderByCreatedAtDesc', 'Sorting in name'],
    ['existsByEmail / countByStatus', 'Boolean / count'],
  ]},
  { title: 'Properties you will set often', rows: [
    ['server.port=8080', 'App port'],
    ['spring.datasource.url/username/password', 'DB connection'],
    ['spring.jpa.hibernate.ddl-auto', 'Schema mode (validate in prod)'],
    ['spring.jpa.show-sql=true', 'Log SQL (learning)'],
    ['spring.profiles.active=dev', 'Active profile'],
    ['logging.level.com.example=DEBUG', 'Package log level'],
    ['management.endpoints.web.exposure.include', 'Actuator endpoints'],
  ]},
]

export const SCHEDULE = [
  { week: 1, title: 'Setup + Java basics', focus: 'Phase 0 + Phase 1 start: variables, operators, conditions, loops', outcome: 'Laptop ready, GitHub repo started, basic Java programs written cold.' },
  { week: 2, title: 'Java: methods, arrays, strings, OOP', focus: 'Phase 1: methods, arrays, strings, classes, OOP, interfaces, exceptions', outcome: 'BankAccount/Product programs; OOP explained out loud.' },
  { week: 3, title: 'Java: collections to modern Java', focus: 'Phase 1: collections, generics, streams, records, annotations', outcome: 'Streams fluency; ready for Spring. Phase 1 boss beaten.' },
  { week: 4, title: 'Maven + first Boot project', focus: 'Phase 2: Maven, Initializr, starters, auto-config, profiles, logging', outcome: 'First Boot app running 3 ways; dev/prod profiles working.' },
  { week: 5, title: 'Spring core concepts', focus: 'Phase 3: IoC/DI, beans, layers, scopes, config, AOP', outcome: 'Explain DI, beans and proxies without notes.' },
  { week: 6, title: 'HTTP + REST APIs I', focus: 'Phase 4: HTTP, controllers, DTOs, validation', outcome: 'In-memory Todo API in Postman.' },
  { week: 7, title: 'REST APIs II', focus: 'Phase 4: errors, ResponseEntity, pagination, CORS', outcome: 'Todo API + tiny React client connected.' },
  { week: 8, title: 'SQL + JDBC + JPA basics', focus: 'Phase 5: SQL, joins, JDBC, entities, relationships', outcome: 'Blog model persisted in MySQL.' },
  { week: 9, title: 'JPA deep: queries, transactions, N+1', focus: 'Phase 5: repositories, JPQL, transactions, N+1, Flyway', outcome: 'N+1 found and fixed with measured query counts.' },
  { week: 10, title: 'Security + JWT', focus: 'Phase 6: BCrypt, filter chain, roles, JWT, CORS/CSRF', outcome: 'Blog API with register/login/roles + React login.' },
  { week: 11, title: 'Testing + production', focus: 'Phase 7: JUnit/Mockito, MockMvc, Swagger, Docker, deploy', outcome: 'Project live with docs, tests and CI.' },
  { week: 12, title: 'Portfolio projects', focus: 'Phase 8: polish projects, README, live links, GitHub', outcome: 'Resume-ready projects with evidence.' },
  { week: 13, title: 'Interviews + apply', focus: 'Phase 8: Java/Spring/SQL revision, mocks, applications', outcome: 'Applying for Java full-stack roles; advanced Phase 9 in parallel after.' },
]

export const BADGES = [
  { id: 'first-step', icon: '👣', name: 'First Step', desc: 'Complete your first sub-topic', test: (s) => s.doneSubs >= 1 },
  { id: 'first-bean', icon: '🌱', name: 'First Bean', desc: 'Finish IoC & Dependency Injection', test: (s) => s.topicDone('ioc-di') },
  { id: 'java-revived', icon: '☕', name: 'Java Revived', desc: 'Complete all of Phase 1', test: (s) => s.phaseDone('p1') },
  { id: 'rest-rookie', icon: '🌐', name: 'REST Rookie', desc: 'Complete all of Phase 4', test: (s) => s.phaseDone('p4') },
  { id: 'db-wizard', icon: '🗄️', name: 'Database Wizard', desc: 'Complete all of Phase 5', test: (s) => s.phaseDone('p5') },
  { id: 'security-guard', icon: '🛡️', name: 'Security Guard', desc: 'Complete all of Phase 6', test: (s) => s.phaseDone('p6') },
  { id: 'boss-slayer', icon: '⚔️', name: 'Boss Slayer', desc: 'Pass 3 phase boss challenges', test: (s) => s.bossesPassed >= 3 },
  { id: 'quiz-master', icon: '🧠', name: 'Quiz Master', desc: 'Answer 15 topic quizzes correctly', test: (s) => s.quizCorrect >= 15 },
  { id: 'problem-solver', icon: '🧩', name: 'Problem Solver', desc: 'Solve 15 practice problems', test: (s) => s.problemsSolved >= 15 },
  { id: 'streak-7', icon: '🔥', name: '7-Day Streak', desc: 'Study 7 days in a row', test: (s) => s.bestStreak >= 7 },
  { id: 'streak-30', icon: '🌋', name: '30-Day Streak', desc: 'Study 30 days in a row', test: (s) => s.bestStreak >= 30 },
  { id: 'halfway', icon: '🏁', name: 'Halfway Hero', desc: 'Reach 50% overall progress', test: (s) => s.percent >= 50 },
  { id: 'spring-master', icon: '👑', name: 'Spring Master', desc: 'Complete every phase', test: (s) => s.percent >= 100 },
]
