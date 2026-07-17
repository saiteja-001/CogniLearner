// Cognizant Digital Nurture 5.0 Preparation Web Application Logic
// Enhanced with Deep Dives and Top Interview Questions for all 14 Modules

const modulesData = [
    {
        id: "m1",
        title: "Module 1 – Design Patterns & Principles",
        priority: 4,
        tagline: "SOLID design principles and common Gang of Four (GoF) design patterns.",
        topics: [
            {
                title: "SOLID Principles Overview",
                content: `
                <p>SOLID is a set of five object-oriented design principles formulated by Robert C. Martin to make software designs more understandable, flexible, and maintainable.</p>
                
                <table class="cheatsheet-table">
                    <tr><th>Letter</th><th>Principle</th><th>Short Meaning</th><th>Real-Life Analogy</th></tr>
                    <tr>
                        <td><strong>S</strong></td>
                        <td>Single Responsibility (SRP)</td>
                        <td>A class should have only one reason to change (one job).</td>
                        <td>A chef in a restaurant only cooks; they don't do accounting or server work.</td>
                    </tr>
                    <tr>
                        <td><strong>O</strong></td>
                        <td>Open-Closed (OCP)</td>
                        <td>Open for extension, closed for modification.</td>
                        <td>A wall socket accepts adapters to plug in new devices without rewriting the wall outlet.</td>
                    </tr>
                    <tr>
                        <td><strong>L</strong></td>
                        <td>Liskov Substitution (LSP)</td>
                        <td>Derived classes must be substitutable for their base classes.</td>
                        <td>A toy duck that needs batteries shouldn't inherit from a real Duck class, as it breaks the swim/quack behavior.</td>
                    </tr>
                    <tr>
                        <td><strong>I</strong></td>
                        <td>Interface Segregation (ISP)</td>
                        <td>Clients shouldn't be forced to depend on methods they don't use.</td>
                        <td>A smart TV remote shouldn't force you to use AC controller buttons; split the controllers.</td>
                    </tr>
                    <tr>
                        <td><strong>D</strong></td>
                        <td>Dependency Inversion (DIP)</td>
                        <td>Depend on abstractions (interfaces), not concrete classes.</td>
                        <td>A wall socket doesn't care if you plug in a lamp or phone charger, it just defines the interface.</td>
                    </tr>
                </table>

                <div class="callout">
                    <strong>Key Benefit:</strong> Reduces code coupling, isolates changes, and increases reusability and testability of individual components.
                </div>

                <h4>SOLID Code Demonstration (Toggle to Compare):</h4>
                <div class="code-toggle-container">
                    <div class="code-toggle-header">
                        <span class="code-toggle-title">Single Responsibility Principle (SRP)</span>
                        <div class="code-toggle-buttons">
                            <button class="code-toggle-btn active bad" onclick="toggleCode(this, 'srp-bad')">Bad (Violation)</button>
                            <button class="code-toggle-btn good" onclick="toggleCode(this, 'srp-good')">Good (SRP Compliant)</button>
                        </div>
                    </div>
                    <div class="toggle-code-block srp-bad active">
                        <pre><code>// Violation: User class handles data AND database persistence AND email notification.
class User {
    private String name;
    private String email;

    public void saveToDatabase() {
        System.out.println("Saving user to DB...");
    }

    public void sendEmail(String msg) {
        System.out.println("Sending email to " + email);
    }
}</code></pre>
                    </div>
                    <div class="toggle-code-block srp-good">
                        <pre><code>// Compliant: Split into three separate classes, each having one responsibility.
class User {
    private String name;
    private String email;
    // Getters and setters
}

class UserRepository {
    public void save(User user) {
        System.out.println("Saving user to DB...");
    }
}

class EmailService {
    public void sendEmail(User user, String msg) {
        System.out.println("Sending email to " + user.getEmail());
    }
}</code></pre>
                    </div>
                </div>
                `
            },
            {
                title: "Design Patterns Quick Guide",
                content: `
                <p>Design patterns are standardized solutions to common software design problems. Here is the surface-level breakdown for the 9 patterns you need to know:</p>

                <table class="cheatsheet-table">
                    <tr><th>Pattern</th><th>Type</th><th>Purpose</th><th>Where it is used / Example</th></tr>
                    <tr>
                        <td><strong>Singleton</strong></td>
                        <td>Creational</td>
                        <td>Ensure a class has only one instance and provides a global access point.</td>
                        <td>Database Connection Pools, Loggers. (e.g., <code>Runtime.getRuntime()</code>)</td>
                    </tr>
                    <tr>
                        <td><strong>Factory</strong></td>
                        <td>Creational</td>
                        <td>Define an interface for creating an object, but let subclasses decide which class to instantiate.</td>
                        <td>Log system choosing Console vs File Logger. (e.g., <code>DriverManager.getConnection()</code>)</td>
                    </tr>
                    <tr>
                        <td><strong>Builder</strong></td>
                        <td>Creational</td>
                        <td>Separate the construction of a complex object from its representation, allowing step-by-step assembly.</td>
                        <td>Constructing complex SQL queries or config models. (e.g., Lombok <code>@Builder</code>)</td>
                    </tr>
                    <tr>
                        <td><strong>Adapter</strong></td>
                        <td>Structural</td>
                        <td>Allow incompatible interfaces to work together by wrapping one inside another.</td>
                        <td>Integrating third-party APIs. (e.g., <code>InputStreamReader</code> wraps <code>InputStream</code>)</td>
                    </tr>
                    <tr>
                        <td><strong>Decorator</strong></td>
                        <td>Structural</td>
                        <td>Dynamically add new behaviors to an object without modifying its structure.</td>
                        <td>Adding scrolling/borders to window frames. (e.g., <code>BufferedInputStream</code> wraps <code>FileInputStream</code>)</td>
                    </tr>
                    <tr>
                        <td><strong>Proxy</strong></td>
                        <td>Structural</td>
                        <td>Provide a surrogate or placeholder for another object to control access, perform lazy loading, or log actions.</td>
                        <td>Hibernate Lazy Loading, Spring Security controls. (e.g., Spring Transaction management proxy)</td>
                    </tr>
                    <tr>
                        <td><strong>Observer</strong></td>
                        <td>Behavioral</td>
                        <td>Define a one-to-many dependency so that when one object changes, all its dependents are notified automatically.</td>
                        <td>Event Listeners, Pub/Sub channels. (e.g., GUI buttons, Kafka Consumers)</td>
                    </tr>
                    <tr>
                        <td><strong>Strategy</strong></td>
                        <td>Behavioral</td>
                        <td>Define a family of algorithms, encapsulate each, and make them interchangeable at runtime.</td>
                        <td>Payment checkout (Credit Card vs PayPal), Sorting algorithms. (e.g., <code>Collections.sort(list, Comparator)</code>)</td>
                    </tr>
                    <tr>
                        <td><strong>MVC</strong></td>
                        <td>Architectural</td>
                        <td>Separate applications into Model (Data), View (UI), and Controller (Flow logic).</td>
                        <td>Web applications (e.g., Spring MVC, Angular).</td>
                    </tr>
                </table>

                <div class="callout callout-skip">
                    <h4>Skip Warning:</h4>
                    Do not spend time writing long implementations of each pattern. Focus on recognizing their diagrams, names, purposes, and real-world examples!
                </div>
                `
            },
            {
                title: "Top Interview Questions",
                content: `
                <h4>Q1: How do you create a thread-safe Singleton class in Java using Double-Checked Locking?</h4>
                <p><strong>Answer:</strong> A double-checked locking singleton checks if the instance is null twice before instantiating inside a synchronized block. The instance variable must be marked as <code>volatile</code> to prevent instruction reordering issue during compilation.</p>
                <pre><code>public class ThreadSafeSingleton {
    private static volatile ThreadSafeSingleton instance;

    private ThreadSafeSingleton() {} // private constructor

    public static ThreadSafeSingleton getInstance() {
        if (instance == null) { // First check
            synchronized (ThreadSafeSingleton.class) {
                if (instance == null) { // Second check
                    instance = new ThreadSafeSingleton();
                }
            }
        }
        return instance;
    }
}</code></pre>

                <hr style="border: 0; border-top: 1px solid var(--glass-border); margin: 15px 0;">
                <h4>Q2: What is the Bill Pugh Singleton implementation? Why is it preferred?</h4>
                <p><strong>Answer:</strong> It uses an inner static helper class to hold the Singleton instance. The helper class is not loaded into memory when the outer class is loaded; it is loaded only when <code>getInstance()</code> is called. This provides lazy initialization and is thread-safe without requiring synchronization blocks, rendering high performance.</p>
                <pre><code>public class BillPughSingleton {
    private BillPughSingleton() {}

    private static class SingletonHelper {
        private static final BillPughSingleton INSTANCE = new BillPughSingleton();
    }

    public static BillPughSingleton getInstance() {
        return SingletonHelper.INSTANCE;
    }
}</code></pre>

                <hr style="border: 0; border-top: 1px solid var(--glass-border); margin: 15px 0;">
                <h4>Q3: Explain the difference between Factory Method and Abstract Factory patterns.</h4>
                <p><strong>Answer:</strong> 
                    <ul>
                        <li><strong>Factory Method</strong> defines an interface for creating a single object, but subclasses decide which class to instantiate. It uses inheritance.</li>
                        <li><strong>Abstract Factory</strong> provides an interface for creating families of related or dependent objects (multiple products) without specifying concrete classes. It uses object composition.</li>
                    </ul>
                </p>

                <hr style="border: 0; border-top: 1px solid var(--glass-border); margin: 15px 0;">
                <h4>Q4: How does a Proxy Pattern differ from a Decorator Pattern?</h4>
                <p><strong>Answer:</strong> While both wrap another object, their intents are different:
                    <ul>
                        <li><strong>Proxy</strong> controls access to the target object (e.g., lazy loading, authorization, logging) and usually manages the lifecycle of the target object itself.</li>
                        <li><strong>Decorator</strong> dynamically adds responsibilities or enhancements to the target object without altering access controls. The client usually passes the target object directly to the decorator.</li>
                    </ul>
                </p>
                `
            }
        ]
    },
    {
        id: "m2",
        title: "Module 2 – Data Structures & Algorithms",
        priority: 3,
        tagline: "Big O notation, sorting, searching, and elementary data structures.",
        topics: [
            {
                title: "Big O Complexity Analysis",
                content: `
                <p>Big O notation describes the performance or execution time of an algorithm in the worst-case scenario relative to the input size <code>n</code>.</p>
                
                <table class="cheatsheet-table">
                    <tr><th>Notation</th><th>Name</th><th>Speed</th><th>Example</th></tr>
                    <tr><td><code>O(1)</code></td><td>Constant Time</td><td>Fastest</td><td>Accessing an array element by index.</td></tr>
                    <tr><td><code>O(log n)</code></td><td>Logarithmic Time</td><td>Very Fast</td><td>Binary Search on a sorted array.</td></tr>
                    <tr><td><code>O(n)</code></td><td>Linear Time</td><td>Fair</td><td>Linear Search through an unsorted array.</td></tr>
                    <tr><td><code>O(n log n)</code></td><td>Linearithmic Time</td><td>Good</td><td>Merge Sort, Quick Sort (average case), Heap Sort.</td></tr>
                    <tr><td><code>O(n²)</code></td><td>Quadratic Time</td><td>Slow</td><td>Bubble Sort, nested loop traversal.</td></tr>
                </table>

                <div class="callout callout-analogy">
                    <h4>Analogy:</h4>
                    Looking up a name in a phone book alphabetically is <code>O(log n)</code>, but reading it from page 1 to the end is <code>O(n)</code>.
                </div>
                `
            },
            {
                title: "Arrays vs Linked Lists",
                content: `
                <p>Understanding the memory structure and operations of the two fundamental linear data structures:</p>

                <table class="cheatsheet-table">
                    <tr><th>Feature</th><th>Array</th><th>Linked List (Singly / Doubly)</th></tr>
                    <tr>
                        <td><strong>Memory allocation</strong></td>
                        <td>Contiguous (consecutive blocks)</td>
                        <td>Non-contiguous (nodes linked by pointers)</td>
                    </tr>
                    <tr>
                        <td><strong>Size</strong></td>
                        <td>Fixed (must declare capacity at start)</td>
                        <td>Dynamic (grows and shrinks automatically)</td>
                    </tr>
                    <tr>
                        <td><strong>Access Index</strong></td>
                        <td><code>O(1)</code> (direct access via address formula)</td>
                        <td><code>O(n)</code> (must traverse from head node)</td>
                    </tr>
                    <tr>
                        <td><strong>Insert / Delete</strong></td>
                        <td><code>O(n)</code> (requires shifting remaining elements)</td>
                        <td><code>O(1)</code> (only update pointers, if position is known)</td>
                    </tr>
                    <tr>
                        <td><strong>Doubly Advantage</strong></td>
                        <td>N/A</td>
                        <td>Can traverse both directions, but takes more memory for extra pointer.</td>
                    </tr>
                </table>
                `
            },
            {
                title: "Sorting & Searching Algorithms",
                content: `
                <h4>Sorting Algorithms</h4>
                <p>Know the primary characteristics and complexities of the four sorting methods:</p>
                <table class="cheatsheet-table">
                    <tr><th>Algorithm</th><th>Best Time</th><th>Average Time</th><th>Worst Time</th><th>Extra Space</th><th>Key Feature</th></tr>
                    <tr><td><strong>Bubble Sort</strong></td><td>O(n)</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>Repeatedly swaps adjacent elements. Simple but slow.</td></tr>
                    <tr><td><strong>Merge Sort</strong></td><td>O(n log n)</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n)</td><td>Divide-and-conquer. Highly stable and guaranteed speed.</td></tr>
                    <tr><td><strong>Quick Sort</strong></td><td>O(n log n)</td><td>O(n log n)</td><td>O(n²)</td><td>O(log n)</td><td>Fastest in practice due to low overhead, but worst-case is O(n²).</td></tr>
                    <tr><td><strong>Heap Sort</strong></td><td>O(n log n)</td><td>O(n log n)</td><td>O(n log n)</td><td>O(1)</td><td>Uses binary heap tree. Guaranteed O(n log n) with no extra memory.</td></tr>
                </table>

                <h4 style="margin-top: 20px;">Searching Algorithms</h4>
                <ul>
                    <li><strong>Linear Search:</strong> Traverses array sequentially. Complexity is <code>O(n)</code>. Works on unsorted arrays.</li>
                    <li><strong>Binary Search:</strong> Divide and conquer approach. Complexity is <code>O(log n)</code>. <strong style="color: var(--accent-orange);">Works ONLY when the array is sorted.</strong></li>
                </ul>

                <div class="callout callout-skip">
                    <h4>Skip Warning:</h4>
                    Skip complex algorithm coding or dry-running. Memorize the complexities, which sorting is fastest/stable, and requirements of Binary Search!
                </div>
                `
            },
            {
                title: "Top Interview Questions",
                content: `
                <h4>Q1: Why does Quick Sort have a worst-case time complexity of O(n²)? How do you prevent it?</h4>
                <p><strong>Answer:</strong> The worst-case O(n²) occurs when the selected pivot consistently splits the array into highly unbalanced partitions (e.g., 0 elements on one side, n-1 on the other). This happens on already sorted or reverse-sorted arrays when the pivot is always chosen as the first or last element. To prevent this, we use <strong>Randomized Quick Sort</strong> (selecting the pivot index randomly) or the <strong>Median-of-Three</strong> pivot selection rule.</p>

                <hr style="border: 0; border-top: 1px solid var(--glass-border); margin: 15px 0;">
                <h4>Q2: What is the difference between Singly Linked List and Doubly Linked List in terms of memory and performance?</h4>
                <p><strong>Answer:</strong> 
                    <ul>
                        <li><strong>Singly Linked List:</strong> Each node stores data and a single pointer referencing the 'next' node. Lower memory consumption, but traversal is unidirectional (cannot search backwards).</li>
                        <li><strong>Doubly Linked List:</strong> Each node stores data and two pointers referencing the 'next' and 'previous' nodes. High memory footprint (requires double pointers per node) but allows bi-directional traversal and easier node deletion when the node pointer itself is provided (no need to scan for the predecessor).</li>
                    </ul>
                </p>

                <hr style="border: 0; border-top: 1px solid var(--glass-border); margin: 15px 0;">
                <h4>Q3: Why is Binary Search O(log n)? Explain the logic.</h4>
                <p><strong>Answer:</strong> Binary Search halves the searchable database array elements with each iteration. In math, dividing an array of size <code>N</code> by 2 repeatedly requires <code>log₂ N</code> steps to reach 1 element. Thus, its search iteration path is logarithmic: <code>O(log n)</code>.</p>
                `
            }
        ]
    },
    {
        id: "m3",
        title: "Module 3 – PL/SQL",
        priority: 4,
        tagline: "Procedural Extension of SQL. Blocks, loops, cursors, procedures, and triggers.",
        topics: [
            {
                title: "SQL vs PL/SQL & Block Structure",
                content: `
                <ul>
                    <li><strong>SQL:</strong> Declarative language. Tells database <em>what</em> data to fetch, but not <em>how</em> to fetch it. Operates on whole sets of rows.</li>
                    <li><strong>PL/SQL:</strong> Procedural Language extension of SQL. Adds controls like variables, loops, conditionals, error handling, and modularity. Executes block-by-block.</li>
                </ul>

                <h4 style="margin-top: 15px;">PL/SQL Block Structure</h4>
                <pre><code>DECLARE
   -- Declaring variables, cursors, custom exceptions
   num LIMIT NUMBER := 10;
BEGIN
   -- Executable statements (IF, LOOP, SQL queries)
   IF num > 5 THEN
      DBMS_OUTPUT.PUT_LINE('Value is greater');
   END IF;
EXCEPTION
   -- Exception handling block
   WHEN OTHERS THEN
      DBMS_OUTPUT.PUT_LINE('An error occurred!');
END;</code></pre>
                `
            },
            {
                title: "Key Database Objects in PL/SQL",
                content: `
                <table class="cheatsheet-table">
                    <tr><th>Object</th><th>Definition</th><th>Why Use It?</th><th>Basic Example Concept</th></tr>
                    <tr>
                        <td><strong>Variables</strong></td>
                        <td>Named storage space for values.</td>
                        <td>Stores temporary variables during execution.</td>
                        <td><code>v_name VARCHAR2(50);</code></td>
                    </tr>
                    <tr>
                        <td><strong>Cursors</strong></td>
                        <td>A pointer to a memory area containing query output.</td>
                        <td>Process query result rows one by one.</td>
                        <td><code>CURSOR c_emp IS SELECT id FROM emp;</code></td>
                    </tr>
                    <tr>
                        <td><strong>Stored Procedure</strong></td>
                        <td>A named PL/SQL block saved in the DB that executes tasks.</td>
                        <td>Reusability, security, accepts parameters. Does not require returning a value.</td>
                        <td><code>CREATE PROCEDURE raise_salary (id IN NUMBER) ...</code></td>
                    </tr>
                    <tr>
                        <td><strong>Function</strong></td>
                        <td>Similar to a procedure but <strong style="color: var(--danger);">MUST return a value</strong>.</td>
                        <td>Used in calculations and can be called directly in SQL queries.</td>
                        <td><code>CREATE FUNCTION get_tax (sal NUMBER) RETURN NUMBER ...</code></td>
                    </tr>
                    <tr>
                        <td><strong>Package</strong></td>
                        <td>Schema object grouping related functions, procedures, types.</td>
                        <td>Encapsulation, modularity, improves performance.</td>
                        <td><code>CREATE PACKAGE emp_mgmt AS ...</code></td>
                    </tr>
                    <tr>
                        <td><strong>Trigger</strong></td>
                        <td>PL/SQL block executed automatically on specific events (INSERT, UPDATE).</td>
                        <td>Enforces business rules, audit logging, auto-primary keys.</td>
                        <td><code>CREATE TRIGGER audit_log AFTER UPDATE ON employees ...</code></td>
                    </tr>
                </table>

                <div class="callout callout-skip">
                    <h4>Skip Warning:</h4>
                    Do not spend time writing long nested triggers or procedures. Focus on matching definitions, syntax patterns (like return statements), and trigger trigger-points (BEFORE/AFTER).
                </div>
                `
            },
            {
                title: "Top Interview Questions",
                content: `
                <h4>Q1: What is a Cursor? Explain the difference between Implicit and Explicit Cursors.</h4>
                <p><strong>Answer:</strong> A cursor is a database pointer used to fetch and process query records row-by-row.
                    <ul>
                        <li><strong>Implicit Cursors:</strong> Automatically created by Oracle for single-row queries and DML (INSERT, UPDATE, DELETE) statements. Attributes include: <code>SQL%FOUND</code>, <code>SQL%NOTFOUND</code>, <code>SQL%ROWCOUNT</code>.</li>
                        <li><strong>Explicit Cursors:</strong> Declared by the programmer for queries returning multiple rows. Controlled using: <code>DECLARE</code>, <code>OPEN</code>, <code>FETCH</code>, and <code>CLOSE</code>.</li>
                    </ul>
                </p>

                <hr style="border: 0; border-top: 1px solid var(--glass-border); margin: 15px 0;">
                <h4>Q2: What is the difference between row-level and statement-level triggers?</h4>
                <p><strong>Answer:</strong> 
                    <ul>
                        <li><strong>Row-Level Trigger:</strong> Executed once for each row modified by the SQL statement (marked by <code>FOR EACH ROW</code>). It can inspect modified data via <code>:NEW</code> and <code>:OLD</code> bind variables.</li>
                        <li><strong>Statement-Level Trigger:</strong> Executed once per SQL operation, regardless of whether 0 or 1,000 rows are modified. Useful for generic audit logs or checking time constraints.</li>
                    </ul>
                </p>

                <hr style="border: 0; border-top: 1px solid var(--glass-border); margin: 15px 0;">
                <h4>Q3: Can a Stored Function be called inside a SQL SELECT statement? What are the limitations?</h4>
                <p><strong>Answer:</strong> Yes, a stored function can be called in DML/SELECT queries if it follows database rules: it must return database types (like NUMBER, VARCHAR), it cannot execute DML statements (INSERT, UPDATE) on database tables, and it cannot commit or rollback transactions.</p>
                `
            }
        ]
    },
    {
        id: "m4",
        title: "Module 4 – TDD + JUnit + Mockito + Logging + Lombok",
        priority: 5,
        tagline: "Test Driven Development, assertions, mocking dependencies, logging, and boilerplate reduction.",
        topics: [
            {
                title: "TDD, JUnit, and Mockito",
                content: `
                <h4>1. Test Driven Development (TDD)</h4>
                <p>TDD is a software development process where you write tests before writing the implementation code. It relies on the <strong>Red → Green → Refactor Cycle</strong>:</p>
                <ol>
                    <li><strong>Red:</strong> Write a unit test that fails (since the code doesn't exist yet).</li>
                    <li><strong>Green:</strong> Write the minimum code required to make the test pass.</li>
                    <li><strong>Refactor:</strong> Clean up the code (remove duplication, improve design) while keeping the tests passing.</li>
                </ol>

                <h4 style="margin-top: 15px;">2. JUnit assertions & @Test</h4>
                <p>JUnit is the standard testing framework for Java. A test method is marked with the <code>@Test</code> annotation.</p>
                <pre><code>import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

public class CalculatorTest {
    @Test
    public void testAdd() {
        Calculator calc = new Calculator();
        assertEquals(5, calc.add(2, 3)); // Assertions verify expected vs actual values
    }
}</code></pre>

                <h4 style="margin-top: 15px;">3. Mockito (Mocking vs Stubbing)</h4>
                <ul>
                    <li><strong>Mocking:</strong> Creating a fake (mock) object of a dependency (like a database service) so we can test the class under test in isolation.</li>
                    <li><strong>Stubbing:</strong> Telling the mock object how to respond when a specific method is called.</li>
                </ul>
                <pre><code>// Stubbing example: When DB mock is called with ID 1, return dummy customer
when(customerRepoMock.findById(1)).thenReturn(new Customer("Alice"));</code></pre>
                `
            },
            {
                title: "Logging Levels & Lombok Annotations",
                content: `
                <h4>Logging (SLF4J / Logback)</h4>
                <p>Logging is used to track application execution and identify issues in production without debuggers. Know the three primary levels:</p>
                <ul>
                    <li><strong>INFO:</strong> Routine messages showing application flow (e.g. "Application started successfully").</li>
                    <li><strong>WARN:</strong> Unexpected runtime events that don't stop the app but indicate potential issues (e.g. "Low disk space", "Slow database query").</li>
                    <li><strong>ERROR:</strong> Fatal errors or exceptions where user requests fail (e.g. "Database connection timed out").</li>
                </ul>

                <h4 style="margin-top: 15px;">Lombok Annotations Reference</h4>
                <p>Lombok is a Java library that plugs into your editor and build tools, automatically generating boilerplate code during compilation.</p>
                <table class="cheatsheet-table">
                    <tr><th>Annotation</th><th>What it Generates</th></tr>
                    <tr><td><code>@Getter</code> / <code>@Setter</code></td><td>Getter and setter methods for fields.</td></tr>
                    <tr><td><code>@NoArgsConstructor</code></td><td>A public constructor with no arguments.</td></tr>
                    <tr><td><code>@AllArgsConstructor</code></td><td>A public constructor accepting values for all fields.</td></tr>
                    <tr><td><code>@Data</code></td><td>Combines <code>@Getter</code>, <code>@Setter</code>, <code>@ToString</code>, <code>@EqualsAndHashCode</code>, and <code>@RequiredArgsConstructor</code>.</td></tr>
                    <tr><td><code>@Builder</code></td><td>Implements the Builder pattern for object instantiation.</td></tr>
                    <tr><td><code>@Slf4j</code></td><td>Inserts an SLF4J Logger field: <code>private static final Logger log = LoggerFactory.getLogger(Class.class);</code>.</td></tr>
                </table>

                <div class="callout callout-skip">
                    <h4>Skip Warning:</h4>
                    Do not practice typing or writing all these annotations together. Just memorize their exact definitions and output!
                </div>
                `
            },
            {
                title: "Top Interview Questions",
                content: `
                <h4>Q1: What is the difference between @Mock and @InjectMocks in Mockito?</h4>
                <p><strong>Answer:</strong> 
                    <ul>
                        <li><code>@Mock</code> creates a simulated mock instance of a class or interface. It does not call any actual class constructors or methods.</li>
                        <li><code>@InjectMocks</code> creates a real instance of the class under test (the class you are targeting with test scripts) and automatically injects any mocked dependency fields (annotated with @Mock) into it.</li>
                    </ul>
                </p>

                <hr style="border: 0; border-top: 1px solid var(--glass-border); margin: 15px 0;">
                <h4>Q2: What are the lifecycle methods/annotations in JUnit 5? How are they ordered?</h4>
                <p><strong>Answer:</strong>
                    <ul>
                        <li><code>@BeforeAll</code>: Runs once before all tests in a class. Must be static.</li>
                        <li><code>@BeforeEach</code>: Runs before every single test method.</li>
                        <li><code>@Test</code>: Marks the actual unit test script.</li>
                        <li><code>@AfterEach</code>: Runs after every single test method.</li>
                        <li><code>@AfterAll</code>: Runs once after all tests in a class have finished. Must be static.</li>
                    </ul>
                </p>

                <hr style="border: 0; border-top: 1px solid var(--glass-border); margin: 15px 0;">
                <h4>Q3: Why is SLF4J preferred over direct Log4j logging?</h4>
                <p><strong>Answer:</strong> SLF4J (Simple Logging Facade for Java) is not an implementation; it is a facade/abstraction layer. It allows developers to write logs using standard APIs while decoupling from actual logger implementations (like Logback or Log4j). This allows changing logging engines via dependency config swaps without altering the codebase.</p>
                `
            }
        ]
    },
    {
        id: "m5",
        title: "Module 5 – Spring Core + Maven",
        priority: 5,
        tagline: "Build tools, Inversion of Control, Dependency Injection, and Spring beans.",
        topics: [
            {
                title: "Maven Build Tool & Lifecycle",
                content: `
                <p>Maven is a build automation and project management tool primarily used for Java projects.</p>
                <ul>
                    <li><strong>pom.xml (Project Object Model):</strong> The central XML configuration file containing project metadata, dependencies (external jars), plugins, and build profiles.</li>
                </ul>

                <h4 style="margin-top: 15px;">Build Lifecycle Phases:</h4>
                <ol>
                    <li><code>clean</code>: Deletes the target build directory (deletes old compiled classes).</li>
                    <li><code>compile</code>: Compiles the source code of the project.</li>
                    <li><code>test</code>: Runs the unit tests using JUnit.</li>
                    <li><code>package</code>: Packs the compiled classes into a distributable format (JAR/WAR).</li>
                    <li><code>verify</code>: Runs checks to verify that package meets quality criteria.</li>
                    <li><code>install</code>: Installs the package into local maven repository (for use by other local projects).</li>
                </ol>
                `
            },
            {
                title: "Spring Framework Core: IoC & DI",
                content: `
                <h4>Inversion of Control (IoC) & Dependency Injection (DI)</h4>
                <ul>
                    <li><strong>IoC:</strong> Delegating the control of object creation, configuration, and lifecycles to the Spring container instead of managing them manually via <code>new</code> keywords.</li>
                    <li><strong>DI:</strong> A design pattern to implement IoC where the container supplies a bean's dependencies dynamically.</li>
                </ul>

                <h4 style="margin-top: 15px;">Spring Beans & Containers</h4>
                <ul>
                    <li><strong>Bean:</strong> An object created, configured, and managed by the Spring IoC container.</li>
                    <li><strong>BeanFactory:</strong> The root interface for accessing the Spring container. Employs lazy loading (creates beans only when requested).</li>
                    <li><strong>ApplicationContext:</strong> Sub-interface of BeanFactory. Eagerly instantiates beans and adds enterprise integration services (e.g. AOP, events, translation).</li>
                </ul>

                <h4 style="margin-top: 15px;">AOP (Aspect-Oriented Programming)</h4>
                <p>Allows separation of cross-cutting concerns (like logging, transaction management, auditing) from the business logic by weaving code blocks called Aspects at specific execution points.</p>

                <h4 style="margin-top: 15px;">Basic Stereotype Annotations</h4>
                <p>Annotations used to mark classes so Spring auto-detects them as beans during component scanning:</p>
                <table class="cheatsheet-table">
                    <tr><th>Annotation</th><th>Usage</th></tr>
                    <tr><td><code>@Component</code></td><td>Generic stereotype annotation for any Spring-managed component.</td></tr>
                    <tr><td><code>@Service</code></td><td>Specialized component representing the Business Logic Layer.</td></tr>
                    <tr><td><code>@Repository</code></td><td>Specialized component for the Data Access Layer (handles database translations).</td></tr>
                    <tr><td><code>@Controller</code></td><td>Specialized component representing the Presentation Controller in MVC.</td></tr>
                </table>

                <div class="callout callout-skip">
                    <h4>Skip Warning:</h4>
                    Skip learning XML configuration (like <code>&lt;bean&gt;</code> tags). Focus entirely on annotations and spring container lifecycles!
                </div>
                `
            },
            {
                title: "Top Interview Questions",
                content: `
                <h4>Q1: What is the difference between BeanFactory and ApplicationContext?</h4>
                <p><strong>Answer:</strong> Both are Spring containers, but:
                    <ul>
                        <li><strong>BeanFactory</strong> is the basic container. It instantiates beans <strong>lazily</strong> (when requested via <code>getBean()</code>). Best for resource-constrained environments.</li>
                        <li><strong>ApplicationContext</strong> extends BeanFactory and instantiates singleton beans <strong>eagerly</strong> at startup. It adds advanced enterprise features like AOP, transaction management, internationalization, and application event listeners.</li>
                    </ul>
                </p>

                <hr style="border: 0; border-top: 1px solid var(--glass-border); margin: 15px 0;">
                <h4>Q2: What is the difference between Constructor Injection and Setter Injection? Which is preferred?</h4>
                <p><strong>Answer:</strong> 
                    <ul>
                        <li><strong>Constructor Injection:</strong> Dependencies are passed as constructor arguments. Preferred because it allows making dependencies <code>final</code> (immutability), prevents creating objects with uninitialized dependencies, and simplifies writing mock tests.</li>
                        <li><strong>Setter Injection:</strong> Dependencies are injected via setter methods. Used for optional or mutable dependencies that can be changed after construction.</li>
                    </ul>
                </p>

                <hr style="border: 0; border-top: 1px solid var(--glass-border); margin: 15px 0;">
                <h4>Q3: What are Bean Scopes in Spring? Describe them.</h4>
                <p><strong>Answer:</strong> Spring supports five scopes:
                    <ul>
                        <li><strong>Singleton (Default):</strong> Creates only one bean instance per Spring IoC container.</li>
                        <li><strong>Prototype:</strong> Creates a brand new bean instance every time it is requested.</li>
                        <li><strong>Request:</strong> Creates one instance per HTTP Request (web context only).</li>
                        <li><strong>Session:</strong> Creates one instance per HTTP Session (web context only).</li>
                        <li><strong>Global Session:</strong> One instance per global HTTP Session.</li>
                    </ul>
                </p>

                <hr style="border: 0; border-top: 1px solid var(--glass-border); margin: 15px 0;">
                <h4>Q4: Explain JoinPoint, Pointcut, and Advice in Spring AOP.</h4>
                <p><strong>Answer:</strong> 
                    <ul>
                        <li><strong>JoinPoint:</strong> A specific execution point in the application (like a method invocation).</li>
                        <li><strong>Pointcut:</strong> A regular expression pattern that matches one or more JoinPoints.</li>
                        <li><strong>Advice:</strong> The concrete code executed at a matched Pointcut. Advice types include <code>@Before</code>, <code>@After</code>, <code>@Around</code>, <code>@AfterReturning</code>, and <code>@AfterThrowing</code>.</li>
                    </ul>
                </p>
                `
            }
        ]
    },
    {
        id: "m6",
        title: "Module 6 – Spring Data JPA + Hibernate",
        priority: 5,
        tagline: "Object-Relational Mapping, entity configurations, lazy/eager loading, and CRUD repositories.",
        topics: [
            {
                title: "JPA, Hibernate, and ORM Concepts",
                content: `
                <ul>
                    <li><strong>ORM (Object-Relational Mapping):</strong> Technique of mapping database tables to programming objects (classes), removing the need for manual JDBC query mappings.</li>
                    <li><strong>JPA (Java Persistence API):</strong> The standard Java specification (contract) defining ORM interfaces and rules. <span style="color: var(--accent-orange);">JPA does not run code by itself; it is only a guideline.</span></li>
                    <li><strong>Hibernate:</strong> A concrete implementation of the JPA specification. Converts classes to tables and runs SQL operations.</li>
                    <li><strong>Spring Data JPA:</strong> A framework built on top of JPA that simplifies database access, automatically implementing repositories with CRUD operations.</li>
                </ul>

                <h4 style="margin-top: 15px;">Lazy vs Eager Loading</h4>
                <ul>
                    <li><strong>Lazy Loading:</strong> Related entities are not loaded from the database until they are explicitly accessed in the code. Saves memory and SQL execution time.</li>
                    <li><strong>Eager Loading:</strong> Related entities are fetched immediately along with the parent entity using database JOINs. Can degrade performance if related data is large.</li>
                </ul>
                `
            },
            {
                title: "Core JPA Entity Annotations",
                content: `
                <p>Below is a typical Spring Data JPA model class demonstrating annotations:</p>
                <pre><code>import javax.persistence.*;

@Entity                     // Marks class as a database table entity
@Table(name = "employees")  // Maps entity to specific database table name
public class Employee {
    
    @Id                     // Declares this field as the primary key
    @GeneratedValue(strategy = GenerationType.IDENTITY) // Auto-generates keys
    private Long id;

    @Column(name = "emp_name", nullable = false) // Defines custom column configurations
    private String name;
}</code></pre>

                <h4 style="margin-top: 15px;">Spring Data Repository</h4>
                <p>Creating database operations in Spring Data JPA requires only writing an interface:</p>
                <pre><code>import org.springframework.data.jpa.repository.JpaRepository;

public interface EmployeeRepository extends JpaRepository&lt;Employee, Long&gt; {
    // CRUD methods (save, findById, delete) are implemented automatically!
}</code></pre>

                <div class="callout callout-skip">
                    <h4>Skip Warning:</h4>
                    Avoid deep-diving into complex relationships (like <code>@ManyToMany</code> with join tables) or manual transaction configurations. Know the annotations and basic repository interfaces!
                </div>
                `
            },
            {
                title: "Top Interview Questions",
                content: `
                <h4>Q1: What is the N+1 Select Problem in Hibernate? How do you resolve it?</h4>
                <p><strong>Answer:</strong> The N+1 select problem occurs when Hibernate executes one query to fetch <code>N</code> parent records, and then runs <code>N</code> separate queries to fetch the lazy-loaded child records for each parent (resulting in 1 + N queries). It can be resolved by using <strong>Join Fetch</strong> queries (e.g. <code>SELECT e FROM Employee e JOIN FETCH e.projects</code>) or using <code>@EntityGraph</code> annotations to fetch child associations eagerly in a single SQL operation.</p>

                <hr style="border: 0; border-top: 1px solid var(--glass-border); margin: 15px 0;">
                <h4>Q2: Describe the different states of an Entity in the JPA lifecycle.</h4>
                <p><strong>Answer:</strong> An entity can exist in one of four states:
                    <ul>
                        <li><strong>Transient:</strong> A newly created class instance that has never been associated with a JPA persistence context or mapped to a database row.</li>
                        <li><strong>Managed (Persistent):</strong> Associated with an active persistence context. Modifications to fields are automatically tracked and synchronized with the database (dirty checking) at commit time.</li>
                        <li><strong>Detached:</strong> Associated with a database row but no longer tracked by an active persistence context (session closed or object detached).</li>
                        <li><strong>Removed:</strong> Associated with a persistent context but marked for deletion from the database.</li>
                    </ul>
                </p>

                <hr style="border: 0; border-top: 1px solid var(--glass-border); margin: 15px 0;">
                <h4>Q3: What is the difference between JPA, Hibernate, and Spring Data JPA?</h4>
                <p><strong>Answer:</strong> 
                    <ul>
                        <li><strong>JPA</strong> is a specification (standard contract) for ORM in Java.</li>
                        <li><strong>Hibernate</strong> is an implementation framework of the JPA specification.</li>
                        <li><strong>Spring Data JPA</strong> is a framework abstraction built on top of JPA to minimize database boilerplate code, automatically generating CRUD methods using interfaces.</li>
                    </ul>
                </p>
                `
            }
        ]
    },
    {
        id: "m7",
        title: "Module 7 – Spring REST",
        priority: 5,
        tagline: "Building REST APIs, handling HTTP request methods, and status codes.",
        topics: [
            {
                title: "REST APIs & HTTP Methods",
                content: `
                <p>REST (Representational State Transfer) is an architectural style for designing networked applications. It maps operations to standard HTTP methods:</p>
                <table class="cheatsheet-table">
                    <tr><th>HTTP Method</th><th>CRUD Mapping</th><th>Safe?</th><th>Idempotent?</th></tr>
                    <tr><td><strong>GET</strong></td><td>Read (retrieve data)</td><td>Yes</td><td>Yes</td></tr>
                    <tr><td><strong>POST</strong></td><td>Create (new resource)</td><td>No</td><td>No</td></tr>
                    <tr><td><strong>PUT</strong></td><td>Update (replace entire resource)</td><td>No</td><td>Yes</td></tr>
                    <tr><td><strong>DELETE</strong></td><td>Delete</td><td>No</td><td>Yes</td></tr>
                </table>

                <h4 style="margin-top: 15px;">Standard HTTP Status Codes:</h4>
                <ul>
                    <li><code>200 OK</code>: The request succeeded.</li>
                    <li><code>201 Created</code>: The request succeeded and a new resource was successfully created.</li>
                    <li><code>400 Bad Request</code>: The server cannot process request due to client side validation error.</li>
                    <li><code>404 Not Found</code>: The requested resource does not exist.</li>
                    <li><code>500 Internal Server Error</code>: The server encountered an error during request processing.</li>
                </ul>
                `
            },
            {
                title: "Spring Boot REST Annotations",
                content: `
                <p>A typical REST controller implementation:</p>
                <pre><code>@RestController               // Combines @Controller and @ResponseBody
@RequestMapping("/api/users") // Defines base path for mapping endpoints
public class UserRestController {

    @GetMapping("/{id}")       // Maps GET requests (e.g. /api/users/5)
    public ResponseEntity&lt;User&gt; getUserById(@PathVariable Long id) { // PathVariable extracts path parameter
        return ResponseEntity.ok(userService.getById(id));
    }

    @PostMapping               // Maps POST requests
    public ResponseEntity&lt;User&gt; createUser(@RequestBody User user) { // RequestBody parses incoming JSON
        User created = userService.save(user);
        return new ResponseEntity<>(created, HttpStatus.CREATED); // Returns 201 Created
    }
}</code></pre>

                <div class="callout callout-skip">
                    <h4>Skip Warning:</h4>
                    Do not write advanced OAuth2 security code or custom filters. Stick to basic mappings, paths, request bodies, and HTTP status outputs.
                </div>
                `
            },
            {
                title: "Top Interview Questions",
                content: `
                <h4>Q1: What is the difference between @PathVariable and @RequestParam?</h4>
                <p><strong>Answer:</strong> 
                    <ul>
                        <li><code>@PathVariable</code> extracts values embedded directly in the URI path itself (e.g., <code>/api/users/5</code> mapped as <code>/api/users/{id}</code>).</li>
                        <li><code>@RequestParam</code> extracts query parameters appended to the URL (e.g., <code>/api/users?id=5</code> or <code>/api/users?page=1&size=10</code>).</li>
                    </ul>
                </p>

                <hr style="border: 0; border-top: 1px solid var(--glass-border); margin: 15px 0;">
                <h4>Q2: How do you handle exceptions globally in Spring REST?</h4>
                <p><strong>Answer:</strong> We use the <code>@ControllerAdvice</code> (or <code>@RestControllerAdvice</code>) annotation on a class to define global exception handlers. Inside this class, we write methods annotated with <code>@ExceptionHandler(ExceptionClass.class)</code> to catch target exceptions and return custom, structured error responses with HTTP statuses.</p>
                <pre><code>@RestControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(UserNotFoundException.class)
    public ResponseEntity&lt;ErrorDetails&gt; handleUserNotFound(UserNotFoundException ex) {
        ErrorDetails err = new ErrorDetails("USER_NOT_FOUND", ex.getMessage());
        return new ResponseEntity<>(err, HttpStatus.NOT_FOUND);
    }
}</code></pre>

                <hr style="border: 0; border-top: 1px solid var(--glass-border); margin: 15px 0;">
                <h4>Q3: What makes an HTTP method 'idempotent'? Give examples.</h4>
                <p><strong>Answer:</strong> An HTTP method is idempotent if executing it multiple times yields the exact same state outcome on the database server as executing it once. 
                    <ul>
                        <li><strong>Idempotent:</strong> <code>GET</code>, <code>PUT</code>, <code>DELETE</code>.</li>
                        <li><strong>Non-Idempotent:</strong> <code>POST</code> (repeated execution inserts multiple duplicate rows).</li>
                    </ul>
                </p>
                `
            }
        ]
    },
    {
        id: "m8",
        title: "Module 8 – Microservices",
        priority: 4,
        tagline: "Decomposing applications into modular services, discovery, gateways, and load balancing.",
        topics: [
            {
                title: "Monolith vs Microservices & Architecture",
                content: `
                <ul>
                    <li><strong>Monolith:</strong> A single, unified deployment containing all business domains. Easy to deploy initially, but hard to scale, slower builds, and single point of failure (if one part crashes, the whole app goes down).</li>
                    <li><strong>Microservices:</strong> Decomposes the application into small, independent services communicating over lightweight protocols (REST API, gRPC). Each service has its own codebase, deployment pipeline, and database. Scale and repair services independently.</li>
                </ul>

                <h4 style="margin-top: 15px;">Core Microservices Infrastructure Components:</h4>
                <table class="cheatsheet-table">
                    <tr><th>Component</th><th>Purpose</th><th>Netflix / Spring Cloud Solution</th></tr>
                    <tr>
                        <td><strong>API Gateway</strong></td>
                        <td>Single entry point for all clients. Routes requests, handles authorization, rate limiting.</td>
                        <td>Spring Cloud Gateway</td>
                    </tr>
                    <tr>
                        <td><strong>Service Discovery</strong></td>
                        <td>A registry where all microservices register their IP and port, allowing dynamically locating instances.</td>
                        <td>Netflix Eureka Server</td>
                    </tr>
                    <tr>
                        <td><strong>Config Server</strong></td>
                        <td>Centralized server to manage property configurations for all services across different environments.</td>
                        <td>Spring Cloud Config Server</td>
                    </tr>
                    <tr>
                        <td><strong>Load Balancing</strong></td>
                        <td>Distributes client request loads across multiple running instances of a service.</td>
                        <td>Spring Cloud LoadBalancer</td>
                    </tr>
                </table>

                <div class="callout callout-skip">
                    <h4>Skip Warning:</h4>
                    Do not spend time launching Eureka servers, writing Feign client code, or coding resilient load balancers. Memorize what roles each service plays!
                </div>
                `
            },
            {
                title: "Top Interview Questions",
                content: `
                <h4>Q1: How does Service Discovery (Eureka) work in microservices?</h4>
                <p><strong>Answer:</strong> When a microservice instance boots up, it registers its service ID, IP address, and port with the Eureka server (Service Registration). It sends periodic "heartbeats" (typically every 30 seconds) to inform Eureka it is healthy. Other client microservices query Eureka to retrieve the directory registry of running instances (Service Discovery) to route requests.</p>

                <hr style="border: 0; border-top: 1px solid var(--glass-border); margin: 15px 0;">
                <h4>Q2: What is the role of an API Gateway in Microservices?</h4>
                <p><strong>Answer:</strong> An API Gateway is a reverse proxy positioned between clients and microservices. It handles:
                    <ul>
                        <li><strong>Request Routing:</strong> Forwards client requests to appropriate downstream services.</li>
                        <li><strong>Cross-Cutting Concerns:</strong> Centralizes authentication/JWT checks, CORS, SSL termination, and rate limiting.</li>
                        <li><strong>Request/Response transformation:</strong> Filters and modifies payloads.</li>
                    </ul>
                </p>

                <hr style="border: 0; border-top: 1px solid var(--glass-border); margin: 15px 0;">
                <h4>Q3: How does Spring Cloud Config Server refresh properties dynamically without server restarts?</h4>
                <p><strong>Answer:</strong> The Config Server fetches raw properties from a Git/file repository. Client services integrate <code>@RefreshScope</code> annotations on classes loading config values. When properties change, a REST POST call to the client's Actuator endpoint (<code>/actuator/refresh</code>) triggers Spring to re-fetch configuration values dynamically without restarting the server container.</p>
                `
            }
        ]
    },
    {
        id: "m9",
        title: "Module 9 – Angular",
        priority: 4,
        tagline: "Single Page Application framework. Components, modules, routing, and RxJS.",
        topics: [
            {
                title: "Angular Architectural Building Blocks",
                content: `
                <p>Angular is a component-based frontend framework for building Single Page Applications (SPAs).</p>
                <ul>
                    <li><strong>Component:</strong> The basic building block of UI. Combines an <strong>HTML template</strong> (UI layout), <strong>CSS styles</strong> (design), and a <strong>TypeScript class</strong> (defines state and interactive properties). Mark with <code>@Component</code>.</li>
                    <li><strong>Module:</strong> Groups related components, services, and directives into cohesive blocks. Every Angular app has at least one root module (typically <code>AppModule</code>) declared with <code>@NgModule</code>.</li>
                    <li><strong>Service:</strong> Reusable class meant to hold business logic, share state across components, or perform network operations. Handled via <strong>Dependency Injection</strong>. Annotated with <code>@Injectable</code>.</li>
                </ul>
                `
            },
            {
                title: "Forms, Http, and RxJS",
                content: `
                <ul>
                    <li><strong>Routing:</strong> The mechanism that manages page transitions entirely on the client side, showing different components without reloading the browser.</li>
                    <li><strong>Forms:</strong> Angular provides two modules: Template-driven Forms (simple, model-based validation in HTML) and Reactive Forms (robust, programmatic forms in TypeScript).</li>
                    <li><strong>HttpClient:</strong> A built-in service to communicate with backend APIs via HTTP requests (returns Observables).</li>
                    <li><strong>RxJS (Reactive Extensions for JS):</strong> A library for handling asynchronous data flows using **Observables**. Instead of a one-time promise, components subscribe to streams of data that emit changes over time.</li>
                </ul>

                <div class="callout callout-skip">
                    <h4>Skip Warning:</h4>
                    Do not write advanced TypeScript algorithms or structure complex forms. Memorize what RxJS is, and the distinction between components, modules, and services!
                </div>
                `
            },
            {
                title: "Top Interview Questions",
                content: `
                <h4>Q1: Describe the Lifecycle Hooks in Angular. Which are most commonly used?</h4>
                <p><strong>Answer:</strong> Angular manages component lifecycles, triggering hooks at specific milestones:
                    <ul>
                        <li><code>ngOnChanges</code>: Fired when component input properties (<code>@Input</code>) change.</li>
                        <li><code>ngOnInit</code>: Fired once after components are initialized. Used to load initial data from services.</li>
                        <li><code>ngOnDestroy</code>: Fired just before Angular destroys the component. Used to clean up memory, cancel intervals, and unsubscribe from Observables.</li>
                    </ul>
                </p>

                <hr style="border: 0; border-top: 1px solid var(--glass-border); margin: 15px 0;">
                <h4>Q2: What is the difference between structural directives and attribute directives?</h4>
                <p><strong>Answer:</strong> 
                    <ul>
                        <li><strong>Structural Directives</strong> alter the layout structure of the DOM by adding, removing, or manipulating elements (prefixed with an asterisk, e.g. <code>*ngIf</code>, <code>*ngFor</code>).</li>
                        <li><strong>Attribute Directives</strong> alter the appearance or behavior of an existing DOM element (e.g. <code>ngClass</code>, <code>ngStyle</code>).</li>
                    </ul>
                </p>

                <hr style="border: 0; border-top: 1px solid var(--glass-border); margin: 15px 0;">
                <h4>Q3: What is the difference between Observable and Promise?</h4>
                <p><strong>Answer:</strong> 
                    <ul>
                        <li><strong>Promise:</strong> Emits a single asynchronous value and is not cancellable. Eagerly starts execution.</li>
                        <li><strong>Observable (RxJS):</strong> Emits multiple values over time (a stream), is lazy (starts only when subscribed to), and can be cancelled using <code>unsubscribe()</code>.</li>
                    </ul>
                </p>
                `
            }
        ]
    },
    {
        id: "m10",
        title: "Module 10 – Application Debugging",
        priority: 2,
        tagline: "Debugging frontends using Chrome DevTools and backend debugging in VS Code.",
        topics: [
            {
                title: "Chrome DevTools Panels & Debugging",
                content: `
                <p>Google Chrome DevTools is built directly into the browser, enabling debugging and inspecting frontend web pages:</p>
                <ul>
                    <li><strong>Console:</strong> Evaluates JavaScript expressions, prints logged outputs (<code>console.log</code>), and shows runtime error stacks.</li>
                    <li><strong>Breakpoints:</strong> Instructs the browser to pause JavaScript execution at a specific line of code, allowing you to examine variables at that exact moment.</li>
                    <li><strong>Call Stack:</strong> Shows the active tree execution path of function calls that led to the current paused breakpoint.</li>
                    <li><strong>Watches:</strong> Allows you to pin specific variables so you can watch their values change live as you step through the execution lines.</li>
                </ul>
                `
            },
            {
                title: "VS Code Debugger Basics",
                content: `
                <ul>
                    <li><strong>VS Code Debugger:</strong> Allows developers to run, debug, and trace server-side code (like Java, NodeJS) directly inside the workspace.</li>
                    <li>Uses a configuration file located at <code>.vscode/launch.json</code> to declare debug ports, environment variables, and entry classes.</li>
                </ul>

                <div class="callout callout-skip">
                    <h4>Skip Warning:</h4>
                    Do not memorize complex layout debugging configs or call stacks. Just know the definition of breakpoints, console, watches, and launch files.
                </div>
                `
            },
            {
                title: "Top Interview Questions",
                content: `
                <h4>Q1: What is a Breakpoint? Explain the difference between standard and conditional breakpoints.</h4>
                <p><strong>Answer:</strong> A breakpoint instructs the debugger to pause code execution at a specific line.
                    <ul>
                        <li><strong>Standard Breakpoint:</strong> Pauses execution every time that line of code is hit.</li>
                        <li><strong>Conditional Breakpoint:</strong> Pauses execution only when a user-defined boolean expression evaluates to true (e.g. <code>userId === 5</code>). This is highly useful when debugging issues inside large loops.</li>
                    </ul>
                </p>

                <hr style="border: 0; border-top: 1px solid var(--glass-border); margin: 15px 0;">
                <h4>Q2: What is the purpose of the Call Stack pane in DevTools during debugging?</h4>
                <p><strong>Answer:</strong> The Call Stack pane lists the hierarchy of active functions that have been called but have not yet returned. It shows the execution path that led to the current breakpoint, allowing developers to trace backwards to locate where an unexpected function call originated.</p>
                `
            }
        ]
    },
    {
        id: "m11",
        title: "Module 11 – Git",
        priority: 4,
        tagline: "Distributed version control commands and workflow concepts.",
        topics: [
            {
                title: "Git Core Commands Reference",
                content: `
                <p>Git is a distributed version control system to track changes in code. Memorize the purpose of these essential commands:</p>
                <table class="cheatsheet-table">
                    <tr><th>Command</th><th>Purpose</th></tr>
                    <tr><td><code>git init</code></td><td>Initializes a new empty Git repository in the current folder.</td></tr>
                    <tr><td><code>git clone &lt;url&gt;</code></td><td>Downloads an existing remote repository onto your local computer.</td></tr>
                    <tr><td><code>git add &lt;file&gt;</code></td><td>Stages file changes, prepping them to be saved in the next commit.</td></tr>
                    <tr><td><code>git commit -m "msg"</code></td><td>Saves the staged changes locally, creating a permanent history snapshot.</td></tr>
                    <tr><td><code>git push</code></td><td>Sends local commits up to the remote repository (e.g. GitHub).</td></tr>
                    <tr><td><code>git pull</code></td><td>Fetches changes from the remote repository and merges them into your local branch.</td></tr>
                    <tr><td><code>git branch &lt;name&gt;</code></td><td>Lists branches, or creates a new parallel branch with the specified name.</td></tr>
                    <tr><td><code>git merge &lt;branch&gt;</code></td><td>Combines history changes from another branch into your current active branch.</td></tr>
                </table>
                `
            },
            {
                title: "Core Git Concepts",
                content: `
                <ul>
                    <li><strong>Repository (Repo):</strong> The storage database containing the complete project folder and its commit history.</li>
                    <li><strong>Commit:</strong> A permanent saved checkpoint of your changes. Identified by a unique SHA-1 hash.</li>
                    <li><strong>Branch:</strong> An independent line of development. Allows developer to work on a feature isolated from the main (master/main) branch.</li>
                    <li><strong>Merge Conflict:</strong> Occurs when two branches edit the exact same lines of a file, and Git doesn't know which version to keep. Requires manual developer resolution.</li>
                </ul>
                `
            },
            {
                title: "Top Interview Questions",
                content: `
                <h4>Q1: What is the difference between git merge and git rebase?</h4>
                <p><strong>Answer:</strong> 
                    <ul>
                        <li><code>git merge</code> combines commits from another branch into the current branch by creating a new "Merge Commit". It preserves the chronological history timeline of both branches.</li>
                        <li><code>git rebase</code> moves/re-applies the commits of the current branch onto the tip of the target branch. This creates a clean, linear commit history, but rewrites commit hashes (rewriting history). It should never be used on shared public branches.</li>
                    </ul>
                </p>

                <hr style="border: 0; border-top: 1px solid var(--glass-border); margin: 15px 0;">
                <h4>Q2: What is git stash? When is it used?</h4>
                <p><strong>Answer:</strong> <code>git stash</code> temporarily saves modified tracking files in a stash stack and clears the working directory back to a clean state. It is used when you have half-finished work on a branch and need to quickly switch to another branch to fix a bug without committing unfinished code. You can restore the work later using <code>git stash pop</code>.</p>
                `
            }
        ]
    },
    {
        id: "m12",
        title: "Module 12 – Docker",
        priority: 3,
        tagline: "Containerization concepts, images, and basic commands.",
        topics: [
            {
                title: "Docker Images vs Containers",
                content: `
                <ul>
                    <li><strong>Docker:</strong> An open-source platform that automates the deployment of applications inside lightweight, portable containers.</li>
                    <li><strong>Image:</strong> A read-only template containing instructions to build a container. Think of it as a blueprint or class.</li>
                    <li><strong>Container:</strong> A running, isolated instance of a Docker Image. Think of it as an instance of a class.</li>
                    <li><strong>Volume:</strong> Persistent storage folders mounted on the host machine to prevent data from being wiped out when a container is deleted.</li>
                    <li><strong>Network:</strong> Private networks configured to allow containers to discover and securely communicate with each other.</li>
                </ul>
                `
            },
            {
                title: "Docker Commands Quick List",
                content: `
                <table class="cheatsheet-table">
                    <tr><th>Command</th><th>Purpose</th></tr>
                    <tr><td><code>docker build -t app:v1 .</code></td><td>Builds a new Docker Image named <code>app:v1</code> using the local Dockerfile instructions.</td></tr>
                    <tr><td><code>docker run -d -p 8080:8080 app:v1</code></td><td>Launches the image as a container in the background (<code>-d</code>) mapping port 8080.</td></tr>
                    <tr><td><code>docker ps</code></td><td>Lists all active, currently running containers and their statuses.</td></tr>
                </table>

                <div class="callout callout-skip">
                    <h4>Skip Warning:</h4>
                    Do not practice writing complex multi-stage Dockerfiles or deployment compose configurations. Know image vs container and these three basic commands!
                </div>
                `
            },
            {
                title: "Top Interview Questions",
                content: `
                <h4>Q1: What is the difference between a Docker Image and a Docker Container?</h4>
                <p><strong>Answer:</strong> A <strong>Docker Image</strong> is a read-only, static template containing application binaries, libraries, configurations, and system tools required to run code. A <strong>Docker Container</strong> is a live, running instance of that image, executing in an isolated process space on the host OS.</p>

                <hr style="border: 0; border-top: 1px solid var(--glass-border); margin: 15px 0;">
                <h4>Q2: What is the purpose of Docker Volumes? Why do we use them?</h4>
                <p><strong>Answer:</strong> Docker containers have an ephemeral filesystem; when a container is deleted or rebuilt, all data written inside is lost. A <strong>Volume</strong> maps an external directory on the host system to a container directory, persisting database files or file uploads independently of the container lifecycle.</p>

                <hr style="border: 0; border-top: 1px solid var(--glass-border); margin: 15px 0;">
                <h4>Q3: How does Docker Layer Caching work during build execution?</h4>
                <p><strong>Answer:</strong> Each command in a Dockerfile (e.g. <code>RUN</code>, <code>COPY</code>) creates a new read-only image layer. When rebuilding, Docker matches local instructions with cached layers. If an instruction is unchanged, it uses the cached layer instead of executing it. If a layer is modified (e.g. modified source code), all subsequent layers are invalidated and must be rebuilt.</p>
                `
            }
        ]
    },
    {
        id: "m13",
        title: "Module 13 – Cloud Fundamentals",
        priority: 3,
        tagline: "Cloud models, global infrastructure, and standard AWS service catalog.",
        topics: [
            {
                title: "Cloud Computing Basics & AWS",
                content: `
                <p>Cloud computing is the delivery of compute power, database storage, and applications over the internet with pay-as-you-go pricing.</p>
                
                <h4 style="margin-top: 15px;">Core Amazon Web Services (AWS) Guide:</h4>
                <table class="cheatsheet-table">
                    <tr><th>AWS Service</th><th>Type</th><th>Simple Explanation (Surface Level)</th></tr>
                    <tr>
                        <td><strong>EC2 (Elastic Compute Cloud)</strong></td>
                        <td>Compute</td>
                        <td>Virtual servers in the cloud. You have full OS controls to install libraries.</td>
                    </tr>
                    <tr>
                        <td><strong>S3 (Simple Storage Service)</strong></td>
                        <td>Storage</td>
                        <td>Scalable object storage bucket used for raw files, images, backups, static websites.</td>
                    </tr>
                    <tr>
                        <td><strong>RDS (Relational Database Service)</strong></td>
                        <td>Database</td>
                        <td>Managed SQL databases (PostgreSQL, MySQL, Oracle). Handles backups and updates automatically.</td>
                    </tr>
                    <tr>
                        <td><strong>Lambda</strong></td>
                        <td>Serverless Compute</td>
                        <td>Runs backend code directly on events (uploads, API calls) without provisioning servers. Pay only when code executes.</td>
                    </tr>
                    <tr>
                        <td><strong>API Gateway</strong></td>
                        <td>Networking</td>
                        <td>Managed service to build, secure, and route HTTP/REST APIs directly to lambda or backend endpoints.</td>
                    </tr>
                    <tr>
                        <td><strong>Load Balancer (ELB)</strong></td>
                        <td>Networking</td>
                        <td>Distributes incoming web traffic across multiple EC2 server targets to prevent overloading.</td>
                    </tr>
                </table>
                `
            },
            {
                title: "Top Interview Questions",
                content: `
                <h4>Q1: Explain the differences between IaaS, PaaS, and SaaS.</h4>
                <p><strong>Answer:</strong> 
                    <ul>
                        <li><strong>IaaS (Infrastructure as a Service):</strong> Provides raw virtualization resources (virtual machines, networking, storage). You manage the OS, runtime, and app (e.g. AWS EC2).</li>
                        <li><strong>PaaS (Platform as a Service):</strong> Provides runtime environments. You manage only application code; the cloud provider handles servers and scaling (e.g. AWS Elastic Beanstalk).</li>
                        <li><strong>SaaS (Software as a Service):</strong> Completed end-user software hosted in the cloud, accessed via subscription (e.g. Gmail, Office 365).</li>
                    </ul>
                </p>

                <hr style="border: 0; border-top: 1px solid var(--glass-border); margin: 15px 0;">
                <h4>Q2: What is Serverless computing (AWS Lambda)? How does it charge users?</h4>
                <p><strong>Answer:</strong> Serverless compute executes code (functions) only when triggered by events (e.g. file uploads, API requests). Users do not provision or manage virtual servers. Charges are calculated strictly based on the number of requests and the duration of code execution (in milliseconds).</p>

                <hr style="border: 0; border-top: 1px solid var(--glass-border); margin: 15px 0;">
                <h4>Q3: What is the difference between AWS Application Load Balancer (ALB) and Network Load Balancer (NLB)?</h4>
                <p><strong>Answer:</strong> 
                    <ul>
                        <li><strong>ALB</strong> operates at Layer 7 (Application layer). It routes traffic based on HTTP headers, path rules (e.g., <code>/api/orders</code> to order service), and query parameters.</li>
                        <li><strong>NLB</strong> operates at Layer 4 (Transport layer). It handles raw TCP/UDP connections and is built to route millions of low-latency requests per second.</li>
                    </ul>
                </p>
                `
            }
        ]
    },
    {
        id: "m14",
        title: "Module 14 – Agile + GenAI",
        priority: 3,
        tagline: "Agile project workflows, Scrum frameworks, LLMs, and AI coding assistants.",
        topics: [
            {
                title: "Agile Development & Scrum Framework",
                content: `
                <ul>
                    <li><strong>Agile:</strong> An iterative software development philosophy focusing on continuous feedback, rapid releases, and flexible adaptation to user changes.</li>
                    <li><strong>Scrum:</strong> A structured framework to implement Agile.</li>
                </ul>

                <h4 style="margin-top: 15px;">Key Scrum Concepts:</h4>
                <table class="cheatsheet-table">
                    <tr><th>Scrum Term</th><th>Definition</th></tr>
                    <tr><td><strong>Sprint</strong></td><td>A fixed, short cycle (usually 2-4 weeks) during which a development team delivers a working product increment.</td></tr>
                    <tr><td><strong>Product Owner</strong></td><td>The stakeholder responsible for managing the backlog and prioritizing features based on client requests.</td></tr>
                    <tr><td><strong>Scrum Master</strong></td><td>The facilitator who ensures the team follows Scrum processes, removing blockers.</td></tr>
                    <tr><td><strong>Daily Standup</strong></td><td>A brief 15-minute meeting where team members coordinate what they did yesterday, what they plan today, and list roadblocks.</td></tr>
                    <tr><td><strong>User Story</strong></td><td>A simplified description of a feature written from an end-user's viewpoint (e.g. "As a customer, I want to view my balance...").</td></tr>
                    <tr><td><strong>Story Points</strong></td><td>A unit of measurement to estimate the relative size and effort needed to complete a user story.</td></tr>
                </table>
                `
            },
            {
                title: "Generative AI & LLM Fundamentals",
                content: `
                <ul>
                    <li><strong>Generative AI:</strong> A subset of AI capable of generating new content (text, code, images, audio) based on training data.</li>
                    <li><strong>LLM (Large Language Model):</strong> Deep learning algorithms trained on massive datasets of text to understand and generate human-like sentences (e.g. GPT-4, Gemini).</li>
                    <li><strong>Prompt Engineering:</strong> The practice of designing and refining inputs (prompts) to guide Generative AI tools to generate the most accurate responses.</li>
                    <li><strong>GitHub Copilot:</strong> An AI pair-programmer assistant providing inline code suggestions directly in editors (VS Code).</li>
                    <li><strong>Responsible AI:</strong> Ethical guidelines emphasizing safety, privacy, fairness, transparency, and accountability when creating AI systems.</li>
                </ul>

                <div class="callout callout-skip">
                    <h4>Skip Warning:</h4>
                    No coding or machine learning modeling required. Focus on terminology, Scrum roles, and GenAI concepts!
                </div>
                `
            },
            {
                title: "Top Interview Questions",
                content: `
                <h4>Q1: What is Sprint Velocity? How does it help in sprint planning?</h4>
                <p><strong>Answer:</strong> Sprint Velocity is a metric calculating the average number of Story Points completed by a development team over previous sprints. During sprint planning, the team checks this average to determine how many backlog user stories they can realistically commit to for the upcoming sprint.</p>

                <hr style="border: 0; border-top: 1px solid var(--glass-border); margin: 15px 0;">
                <h4>Q2: What is the difference between Zero-shot and Few-shot prompting?</h4>
                <p><strong>Answer:</strong> 
                    <ul>
                        <li><strong>Zero-shot Prompting:</strong> The user gives the LLM a prompt instruction without any examples, expecting it to know the task (e.g. "Translate this code from Java to Python: ...").</li>
                        <li><strong>Few-shot Prompting:</strong> The user provides one or more input-output examples inside the prompt context before writing the actual task, guiding the LLM to yield the desired output format.</li>
                    </ul>
                </p>

                <hr style="border: 0; border-top: 1px solid var(--glass-border); margin: 15px 0;">
                <h4>Q3: What are the core pillars of Responsible AI?</h4>
                <p><strong>Answer:</strong> 
                    <ul>
                        <li><strong>Fairness:</strong> Models should treat all groups equitably, avoiding bias.</li>
                        <li><strong>Reliability & Safety:</strong> AI systems must run reliably and prevent harm.</li>
                        <li><strong>Privacy & Security:</strong> Protect user training data and prevent leakage.</li>
                        <li><strong>Transparency:</strong> Explanations on how models make decisions.</li>
                        <li><strong>Accountability:</strong> Designers are accountable for the outputs of their models.</li>
                    </ul>
                </p>
                `
            }
        ]
    }
];

// Interactive Flashcards Deck (30 cards)
const flashcardsData = [
    { module: "M1: SOLID", question: "What is the Single Responsibility Principle?", answer: "A class should have only one reason to change, meaning it performs exactly one focused job." },
    { module: "M1: SOLID", question: "Define the Open-Closed Principle.", answer: "Software entities should be open for extension but closed for modification." },
    { module: "M1: Patterns", question: "What pattern ensures a class has only one instance and provides a global access point?", answer: "Singleton Pattern." },
    { module: "M1: Patterns", question: "Which pattern encapsulates a family of interchangeable algorithms?", answer: "Strategy Pattern." },
    { module: "M2: DSA", question: "What is the average time complexity of Merge Sort?", answer: "O(n log n) in all cases (best, average, and worst)." },
    { module: "M2: DSA", question: "What are the requirements for Binary Search to work?", answer: "The array must be sorted." },
    { module: "M2: DSA", question: "What is the time complexity of looking up an array element by its index?", answer: "O(1) (Constant Time)." },
    { module: "M3: PL/SQL", question: "What is the difference between a Stored Procedure and a Function?", answer: "A Function must return a value, while a Stored Procedure does not require returning a value." },
    { module: "M3: PL/SQL", question: "What is a Trigger?", answer: "A PL/SQL block that executes automatically in response to DML/DDL events (e.g., BEFORE INSERT)." },
    { module: "M4: Testing", question: "Explain the Red-Green-Refactor cycle in TDD.", answer: "1. Write a failing test (Red). 2. Write code to pass (Green). 3. Clean up the code (Refactor)." },
    { module: "M4: Mockito", question: "What is Stubbing in Mockito?", answer: "Defining mock behavior, telling the mock what to return when called (e.g., when(mock.action()).thenReturn(value))." },
    { module: "M4: Lombok", question: "What does Lombok's @Data annotation generate?", answer: "@Getter, @Setter, @ToString, @EqualsAndHashCode, and @RequiredArgsConstructor." },
    { module: "M5: Maven", question: "What is the purpose of the pom.xml file?", answer: "Project Object Model file containing configurations, dependency imports, and plugins." },
    { module: "M5: Spring", question: "What is Inversion of Control (IoC)?", answer: "Delegating object creation and lifecycle management to the framework container rather than creating objects with 'new'." },
    { module: "M5: Spring", question: "What is the difference between BeanFactory and ApplicationContext?", answer: "BeanFactory loads beans lazily (on demand). ApplicationContext inherits BeanFactory and loads beans eagerly, adding enterprise features." },
    { module: "M6: JPA", question: "What is ORM?", answer: "Object-Relational Mapping. It maps programming objects to relational database tables." },
    { module: "M6: JPA", question: "What is the difference between Lazy and Eager loading?", answer: "Lazy loading fetches related entities on-demand when accessed. Eager loading fetches all related entities immediately." },
    { module: "M7: Spring REST", question: "Which HTTP status code corresponds to '201 Created'?", answer: "Indicates that the request succeeded and a new resource was successfully created." },
    { module: "M7: Spring REST", question: "What is the purpose of @PathVariable?", answer: "Binds a URL template variable directly to a controller method parameter (e.g., /users/{id})." },
    { module: "M8: Microservices", question: "What is Service Discovery (e.g., Netflix Eureka)?", answer: "A registry service where microservices register their IP/port, allowing services to discover each other dynamically." },
    { module: "M8: Microservices", question: "What is the role of an API Gateway?", answer: "Acts as a single entry point for clients, routing requests to individual microservices and handling auth, rate limits." },
    { module: "M9: Angular", question: "What does an Angular Component consist of?", answer: "An HTML template (UI), a CSS stylesheet (design), and a TypeScript class (logic)." },
    { module: "M9: Angular", question: "What is RxJS in Angular?", answer: "A library for reactive programming using Observables to manage asynchronous data streams." },
    { module: "M10: Debugging", question: "What is a Breakpoint?", answer: "A debugger command that pauses code execution at a specific line, enabling inspection of variables." },
    { module: "M11: Git", question: "What does 'git push' do?", answer: "Sends your locally saved branch commits to a remote repository." },
    { module: "M11: Git", question: "What is a Merge Conflict in Git?", answer: "Occurs when changes on different branches clash on the same lines of a file, requiring manual developer resolution." },
    { module: "M12: Docker", question: "What is the difference between a Docker Image and a Container?", answer: "An Image is a read-only template blueprint. A Container is a running, active instance of that Image." },
    { module: "M12: Docker", question: "Which docker command lists all running containers?", answer: "docker ps" },
    { module: "M13: Cloud", question: "What is AWS EC2?", answer: "Elastic Compute Cloud: Virtual servers in the cloud that you have full OS control to configure." },
    { module: "M14: Agile", question: "Who is the Scrum Master?", answer: "The facilitator responsible for keeping the Scrum process running smoothly, removing blockers for the development team." }
];

// Mock Quiz Questions Bank (28 questions: 2 per module)
const quizQuestions = [
    // Module 1
    {
        module: "Module 1: Design Patterns & Principles",
        question: "Which SOLID principle states that 'Software entities should be open for extension, but closed for modification'?",
        choices: [
            "Single Responsibility Principle",
            "Open-Closed Principle",
            "Liskov Substitution Principle",
            "Dependency Inversion Principle"
        ],
        answer: 1,
        explanation: "The Open-Closed Principle (OCP) states that classes should be designable in a way that you can extend their behavior (by inheritance/interfaces) without modifying their original source code."
    },
    {
        module: "Module 1: Design Patterns & Principles",
        question: "Which design pattern is used to construct complex objects step-by-step?",
        choices: [
            "Singleton Pattern",
            "Factory Pattern",
            "Builder Pattern",
            "Strategy Pattern"
        ],
        answer: 2,
        explanation: "The Builder pattern separates the construction of a complex object from its representation, allowing the creation of objects step-by-step (e.g., using chainable setters)."
    },
    // Module 2
    {
        module: "Module 2: DSA",
        question: "Which sorting algorithm guarantees O(n log n) time complexity in the worst-case and uses O(1) extra space?",
        choices: [
            "Quick Sort",
            "Merge Sort",
            "Bubble Sort",
            "Heap Sort"
        ],
        answer: 3,
        explanation: "Heap Sort guarantees O(n log n) performance in all cases and sorts in-place, meaning its auxiliary space complexity is O(1). (Merge Sort requires O(n) space; Quick Sort has a worst-case of O(n²))."
    },
    {
        module: "Module 2: DSA",
        question: "Under what condition is Binary Search applicable to a dataset?",
        choices: [
            "The data must be a LinkedList.",
            "The dataset must be sorted.",
            "The data must contain unique values.",
            "The array size must be a power of two."
        ],
        answer: 1,
        explanation: "Binary Search operates by repeatedly dividing the search space in half. This logic requires the elements to be sorted (increasing or decreasing) to determine which half to search."
    },
    // Module 3
    {
        module: "Module 3: PL/SQL",
        question: "What is the key difference between a PL/SQL Stored Procedure and a Stored Function?",
        choices: [
            "Functions run faster than procedures.",
            "Procedures require exceptions; functions do not.",
            "Functions must return a value; procedures do not.",
            "Procedures are stored in the database; functions are not."
        ],
        answer: 2,
        explanation: "In PL/SQL, a Function is explicitly designed to perform computations and must contain a RETURN statement returning a single value. A Procedure performs tasks and has no return requirement."
    },
    {
        module: "Module 3: PL/SQL",
        question: "Which PL/SQL database object executes automatically in response to table modifications like INSERT or UPDATE?",
        choices: [
            "Cursor",
            "Package",
            "Stored Procedure",
            "Trigger"
        ],
        answer: 3,
        explanation: "A Trigger is a named PL/SQL block stored in the database and fired (executed) automatically by Oracle when a DML event (INSERT, UPDATE, DELETE) or DDL event occurs on a table."
    },
    // Module 4
    {
        module: "Module 4: TDD & Testing",
        question: "What is the correct sequence of steps in the Test Driven Development (TDD) cycle?",
        choices: [
            "Write Code → Run Tests → Refactor",
            "Refactor → Red → Green",
            "Red (Write failing test) → Green (Write code to pass) → Refactor (Clean code)",
            "Green (Write passing code) → Red (Write tests) → Refactor"
        ],
        answer: 2,
        explanation: "TDD relies on the Red-Green-Refactor cycle: first write a test that fails (Red), then write minimal code to make it pass (Green), and finally refactor for readability and performance."
    },
    {
        module: "Module 4: TDD & Testing",
        question: "Which Lombok annotation generates Getter/Setter methods, toString(), equals(), hashCode(), and a constructor for final fields?",
        choices: [
            "@Builder",
            "@Slf4j",
            "@AllArgsConstructor",
            "@Data"
        ],
        answer: 3,
        explanation: "@Data is a convenient shortcut annotation that bundles @Getter, @Setter, @ToString, @EqualsAndHashCode, and @RequiredArgsConstructor together."
    },
    // Module 5
    {
        module: "Module 5: Spring Core & Maven",
        question: "Which Maven build lifecycle phase runs unit tests using the configured test runner?",
        choices: [
            "compile",
            "test",
            "verify",
            "install"
        ],
        answer: 1,
        explanation: "The 'test' phase executes the compiled source code against testing libraries (like JUnit) in your project."
    },
    {
        module: "Module 5: Spring Core & Maven",
        question: "What is the difference between BeanFactory and ApplicationContext in Spring?",
        choices: [
            "BeanFactory supports annotations; ApplicationContext does not.",
            "BeanFactory instantiates beans eagerly; ApplicationContext instantiates beans lazily.",
            "BeanFactory is the newer framework container.",
            "BeanFactory instantiates beans lazily; ApplicationContext instantiates beans eagerly by default and adds enterprise features."
        ],
        answer: 3,
        explanation: "BeanFactory is a lightweight container employing lazy loading (creation on request). ApplicationContext extends BeanFactory, support eager loading (creates singleton beans at startup) and integrates AOP, message resources, and event publishing."
    },
    // Module 6
    {
        module: "Module 6: Spring Data JPA",
        question: "What is JPA (Java Persistence API)?",
        choices: [
            "A concrete database migration utility.",
            "A standard Java specification (guideline) for ORM operations, requiring an implementation like Hibernate.",
            "A Spring-specific database configuration tool.",
            "A SQL driver used to execute query commands directly."
        ],
        answer: 1,
        explanation: "JPA is a Java specification (JSR 338) that defines interfaces and metadata definitions for Object Relational Mapping (ORM). It requires an engine provider (like Hibernate) to operate."
    },
    {
        module: "Module 6: Spring Data JPA",
        question: "Which relationship loading strategy in JPA fetches child entities immediately using JOIN SQL queries?",
        choices: [
            "Lazy Loading",
            "Eager Loading",
            "Dynamic Loading",
            "Eager Streaming"
        ],
        answer: 1,
        explanation: "Eager Loading (FetchType.EAGER) instructs the persistence provider to fetch the associated records immediately from the database alongside the parent entity."
    },
    // Module 7
    {
        module: "Module 7: Spring REST",
        question: "Which HTTP status code should a REST controller return to indicate a new resource was successfully created?",
        choices: [
            "200 OK",
            "201 Created",
            "400 Bad Request",
            "500 Internal Server Error"
        ],
        answer: 1,
        explanation: "201 Created is the standard status code indicating a POST request succeeded and a resource was generated successfully."
    },
    {
        module: "Module 7: Spring REST",
        question: "Which annotation is used in Spring REST to parse and bind the incoming JSON request body to a Java object?",
        choices: [
            "@PathVariable",
            "@RequestParam",
            "@RequestBody",
            "@RestController"
        ],
        answer: 2,
        explanation: "@RequestBody annotation binds the HTTP request body (usually JSON or XML) directly to a domain object passed into the method argument."
    },
    // Module 8
    {
        module: "Module 8: Microservices",
        question: "Which component in a Microservices architecture serves as a central directory registry where services register their network locations?",
        choices: [
            "API Gateway",
            "Config Server",
            "Service Discovery (e.g. Eureka)",
            "Load Balancer"
        ],
        answer: 2,
        explanation: "Service Discovery (like Netflix Eureka) acts as a directory server. Each microservice registers its IP address and running port, allowing other services to search and discover them."
    },
    {
        module: "Module 8: Microservices",
        question: "What is a main disadvantage of a Monolithic architecture compared to Microservices?",
        choices: [
            "Monoliths are too complex to deploy initially.",
            "Single point of failure: a crash in one domain can bring down the entire application.",
            "They communicate via network REST APIs, causing latency.",
            "They do not support relational database engines."
        ],
        answer: 1,
        explanation: "In a monolith, all domains run in a single process. A memory leak or crash in any minor component (e.g., PDF generation) crashes the entire application container."
    },
    // Module 9
    {
        module: "Module 9: Angular",
        question: "What is the primary function of RxJS in Angular?",
        choices: [
            "Compiling TypeScript code to JavaScript.",
            "Handling responsive CSS styles dynamically.",
            "Managing browser routing paths.",
            "Providing a library for reactive programming using Observables to manage asynchronous data streams."
        ],
        answer: 3,
        explanation: "RxJS is a reactive library used in Angular (specifically inside the HttpClient and Forms services) to manage asynchronous events and streams using Observables."
    },
    {
        module: "Module 9: Angular",
        question: "In Angular, what decorator is used to mark a class as a reusable unit of business logic that can be injected into components?",
        choices: [
            "@Component",
            "@NgModule",
            "@Injectable",
            "@Service"
        ],
        answer: 2,
        explanation: "The @Injectable() decorator marks a TypeScript class as a Service that can be handled and instantiated by Angular's Dependency Injection container."
    },
    // Module 10
    {
        module: "Module 10: Debugging",
        question: "Which DevTools panel should you open to pause execution on a specific line of code and inspect variable states?",
        choices: [
            "Network",
            "Sources / Debugger (Breakpoints)",
            "Console",
            "Application"
        ],
        answer: 1,
        explanation: "The Sources panel (in Chrome) contains the JavaScript debugger where developers can click line numbers to place Breakpoints, pausing execution to inspect memory and local variables."
    },
    {
        module: "Module 10: Debugging",
        question: "In VS Code, where are debugging configurations for launching applications stored?",
        choices: [
            "settings.json",
            "package.json",
            ".vscode/launch.json",
            "pom.xml"
        ],
        answer: 2,
        explanation: "VS Code stores custom debug targets, configurations, ports, and execution parameters in a JSON file at .vscode/launch.json inside the root workspace."
    },
    // Module 11
    {
        module: "Module 11: Git",
        question: "Which Git command is used to record staged snapshots permanently into your local database history?",
        choices: [
            "git add",
            "git push",
            "git merge",
            "git commit"
        ],
        answer: 3,
        explanation: "git commit takes all currently staged changes (prepared with git add) and saves them as a revision node locally."
    },
    {
        module: "Module 11: Git",
        question: "What occurs during a Git Merge Conflict?",
        choices: [
            "The remote server blocks pushing due to incorrect user permissions.",
            "A branch name is duplicated on the remote server.",
            "Git is unable to automatically reconcile edits made to the same lines of code on different branches.",
            "A commit message exceeds the character limits."
        ],
        answer: 2,
        explanation: "Merge conflicts occur when changes made in two merging paths overlap on the same lines of code, requiring human intervention to select the correct code compilation."
    },
    // Module 12
    {
        module: "Module 12: Docker",
        question: "What is a Docker Container?",
        choices: [
            "A compressed zip file containing the source code.",
            "A running, active instance of a Docker Image.",
            "A compiler that translates Java classes into native code.",
            "A remote repository server that hosts images."
        ],
        answer: 1,
        explanation: "A Docker Image acts as the read-only blueprint class, whereas a Container represents the active runtime process instantiated from that image class."
    },
    {
        module: "Module 12: Docker",
        question: "Which Docker command is used to package an image using the configurations defined in a Dockerfile?",
        choices: [
            "docker run",
            "docker build",
            "docker ps",
            "docker push"
        ],
        answer: 1,
        explanation: "docker build compiles the instructions inside the Dockerfile (like base OS, copy, run) into a saved Docker Image."
    },
    // Module 13
    {
        module: "Module 13: Cloud",
        question: "Which AWS service provides serverless compute execution, running code in response to events without running constant virtual instances?",
        choices: [
            "AWS EC2",
            "AWS RDS",
            "AWS Lambda",
            "AWS S3"
        ],
        answer: 2,
        explanation: "AWS Lambda is a serverless, event-driven compute engine that runs code dynamically in response to triggers, billing you only for active execution milliseconds."
    },
    {
        module: "Module 13: Cloud",
        question: "What AWS service is primarily used as a scalable object storage repository to store raw static files like images, backups, or index files?",
        choices: [
            "AWS S3 (Simple Storage Service)",
            "AWS RDS",
            "AWS EC2",
            "AWS Load Balancer"
        ],
        answer: 0,
        explanation: "AWS S3 is an internet-facing flat storage service that manages objects (files up to 5TB) stored inside organizational 'buckets'."
    },
    // Module 14
    {
        module: "Module 14: Agile + GenAI",
        question: "Within the Scrum framework, who is responsible for representing customer requirements and prioritizing items in the Product Backlog?",
        choices: [
            "Scrum Master",
            "Lead Developer",
            "Product Owner",
            "Scrum Coach"
        ],
        answer: 2,
        explanation: "The Product Owner represents the business stakeholders and customer requirements, maintaining the list of tasks (the backlog) and ordering priorities."
    },
    {
        module: "Module 14: Agile + GenAI",
        question: "What is the primary definition of Prompt Engineering in Generative AI?",
        choices: [
            "The compilation of deep learning model files.",
            "The process of structuring and refining text inputs to guide a Large Language Model to return optimal responses.",
            "An API integration that deploys models on cloud services.",
            "Ethical review guidelines of AI safety."
        ],
        answer: 1,
        explanation: "Prompt Engineering is the practice of designing, tuning, and phrasing query instructions (prompts) to maximize the accuracy and formatting of generative models."
    }
];

// App States
let activeTab = "dashboard";
let activeModuleId = "m1";
let completedModules = JSON.parse(localStorage.getItem("completedModules") || "[]");
let quizState = {
    active: false,
    questions: [],
    currentIndex: 0,
    score: 0,
    answered: false,
    highScore: parseInt(localStorage.getItem("quizHighScore") || "0")
};
let flashcardIndex = 0;
let flashcardGotItList = JSON.parse(localStorage.getItem("flashcardGotIt") || "[]");

// Initialize Application
document.addEventListener("DOMContentLoaded", () => {
    renderSidebarNav();
    loadDashboardData();
    switchTab(activeTab);
    loadModuleContent(activeModuleId);
    initFlashcards();
    initCheatSheet();

    // Event listener for cheat sheet search
    const searchInput = document.getElementById("csSearch");
    if (searchInput) {
        searchInput.addEventListener("input", filterCheatSheet);
    }
});

// Sidebar Generator
function renderSidebarNav() {
    const navContainer = document.getElementById("sidebar-modules");
    if (!navContainer) return;

    navContainer.innerHTML = "";
    modulesData.forEach(mod => {
        const isCompleted = completedModules.includes(mod.id);
        const starText = "⭐".repeat(mod.priority);
        const isActive = mod.id === activeModuleId;

        const item = document.createElement("div");
        item.className = `nav-item ${isActive ? "active" : ""} ${isCompleted ? "completed" : ""}`;
        item.onclick = () => selectModule(mod.id);

        item.innerHTML = `
            <div class="nav-item-left">
                <div class="nav-item-checkbox" onclick="event.stopPropagation(); toggleModuleCompleted('${mod.id}')"></div>
                <div class="nav-item-title" title="${mod.title}">${mod.title}</div>
            </div>
            <div class="stars">${starText}</div>
        `;
        navContainer.appendChild(item);
    });

    updateProgressBar();
}

// Progress Calculations
function updateProgressBar() {
    const totalModules = modulesData.length;
    const completedCount = completedModules.length;
    const pct = totalModules > 0 ? Math.round((completedCount / totalModules) * 100) : 0;

    const bar = document.getElementById("progress-bar-el");
    const pctText = document.getElementById("progress-pct-text");
    const widgetCountText = document.getElementById("progress-widget-count");

    if (bar) bar.style.width = `${pct}%`;
    if (pctText) pctText.innerText = `${pct}%`;
    if (widgetCountText) widgetCountText.innerText = `${completedCount}/${totalModules} Completed`;

    // Dashboard widgets
    const dbPct = document.getElementById("db-progress-pct");
    const dbBar = document.getElementById("db-progress-bar");
    if (dbPct) dbPct.innerText = `${pct}%`;
    if (dbBar) dbBar.style.width = `${pct}%`;
}

function toggleModuleCompleted(moduleId) {
    const idx = completedModules.indexOf(moduleId);
    if (idx === -1) {
        completedModules.push(moduleId);
    } else {
        completedModules.splice(idx, 1);
    }
    localStorage.setItem("completedModules", JSON.stringify(completedModules));
    renderSidebarNav();
    loadDashboardData();
    updateModuleActionButtons(moduleId);
}

function updateModuleActionButtons(moduleId) {
    const isCompleted = completedModules.includes(moduleId);
    const actionBtn = document.getElementById("btn-complete-module");
    if (actionBtn) {
        if (isCompleted) {
            actionBtn.innerText = "✓ Completed";
            actionBtn.classList.add("active");
        } else {
            actionBtn.innerText = "Mark Completed";
            actionBtn.classList.remove("active");
        }
    }
}

// Module Selection
function selectModule(moduleId) {
    activeModuleId = moduleId;
    renderSidebarNav();
    loadModuleContent(moduleId);
    switchTab("study");
}

function loadModuleContent(moduleId) {
    const mod = modulesData.find(m => m.id === moduleId);
    if (!mod) return;

    const titleEl = document.getElementById("study-title");
    const tagEl = document.getElementById("study-tagline");
    const container = document.getElementById("study-topics-container");
    const actionBtn = document.getElementById("btn-complete-module");

    if (titleEl) titleEl.innerText = mod.title;
    if (tagEl) tagEl.innerText = mod.tagline;

    if (actionBtn) {
        actionBtn.onclick = () => toggleModuleCompleted(moduleId);
        updateModuleActionButtons(moduleId);
    }

    if (container) {
        container.innerHTML = "";
        
        const accordion = document.createElement("div");
        accordion.className = "topic-accordion";

        mod.topics.forEach((topic, idx) => {
            const card = document.createElement("div");
            card.className = `accordion-card ${idx === 0 ? "open" : ""}`;

            card.innerHTML = `
                <div class="accordion-header" onclick="toggleAccordion(this)">
                    <h3>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-book-open"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
                        ${topic.title}
                    </h3>
                    <div class="accordion-arrow">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down"><path d="m6 9 6 6 6-6"/></svg>
                    </div>
                </div>
                <div class="accordion-content">
                    <div class="accordion-inner-body">
                        ${topic.content}
                    </div>
                </div>
            `;
            
            // Attach copy action to any pre elements loaded
            const preElements = card.querySelectorAll("pre");
            preElements.forEach(pre => {
                const container = document.createElement("div");
                container.className = "code-container";
                pre.parentNode.insertBefore(container, pre);
                container.appendChild(pre);

                const btn = document.createElement("button");
                btn.className = "copy-btn";
                btn.innerText = "Copy";
                btn.onclick = () => {
                    const text = pre.innerText.trim();
                    navigator.clipboard.writeText(text).then(() => {
                        btn.innerText = "Copied!";
                        setTimeout(() => btn.innerText = "Copy", 2000);
                    });
                };
                container.appendChild(btn);
            });

            accordion.appendChild(card);
        });

        container.appendChild(accordion);
    }
}

function toggleAccordion(headerEl) {
    const card = headerEl.parentElement;
    const isOpen = card.classList.contains("open");
    
    // Close other items
    const siblings = card.parentElement.querySelectorAll(".accordion-card");
    siblings.forEach(sib => sib.classList.remove("open"));

    if (!isOpen) {
        card.classList.add("open");
    }
}

// SOLID Code toggler
function toggleCode(btn, codeId) {
    const container = btn.closest(".code-toggle-container");
    const blocks = container.querySelectorAll(".toggle-code-block");
    const buttons = container.querySelectorAll(".code-toggle-btn");

    buttons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    blocks.forEach(block => {
        if (block.classList.contains(codeId)) {
            block.classList.add("active");
        } else {
            block.classList.remove("active");
        }
    });
}

// Dashboard Data loader
function loadDashboardData() {
    const completedCount = completedModules.length;
    const totalModules = modulesData.length;

    // Metrics widgets
    const mRead = document.getElementById("metric-modules-read");
    const mQuiz = document.getElementById("metric-quiz-score");
    const mCards = document.getElementById("metric-cards-reviewed");

    if (mRead) mRead.innerText = `${completedCount}/${totalModules}`;
    if (mQuiz) mQuiz.innerText = `${quizState.highScore}/15`;
    if (mCards) mCards.innerText = `${flashcardGotItList.length}/${flashcardsData.length}`;
}

// Tab Switching
function switchTab(tabId) {
    activeTab = tabId;
    
    // Update active state on footer navigation buttons
    const buttons = document.querySelectorAll(".sidebar-tabs .tab-btn");
    buttons.forEach(btn => {
        if (btn.getAttribute("onclick").includes(tabId)) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });

    // Update active class on content sections
    const sections = document.querySelectorAll(".content-section");
    sections.forEach(sec => {
        if (sec.id === `${tabId}-section`) {
            sec.classList.add("active");
        } else {
            sec.classList.remove("active");
        }
    });

    if (tabId === "dashboard") {
        loadDashboardData();
        updateProgressBar();
    }
}

// Flashcards Controller
function initFlashcards() {
    flashcardIndex = 0;
    renderFlashcard();
}

// Flashcard Renderer
function renderFlashcard() {
    const cardEl = document.getElementById("flashcard-box");
    const progressEl = document.getElementById("flashcard-progress-text");
    const gotItCheckbox = document.getElementById("flashcard-known");
    
    if (!cardEl) return;
    
    // Remove flip state
    cardEl.classList.remove("flipped");

    const item = flashcardsData[flashcardIndex];
    
    cardEl.querySelector(".flashcard-tag").innerText = item.module;
    cardEl.querySelector(".card-front h3").innerText = item.question;
    cardEl.querySelector(".card-back p").innerText = item.answer;

    if (progressEl) {
        progressEl.innerText = `Card ${flashcardIndex + 1} of ${flashcardsData.length}`;
    }

    if (gotItCheckbox) {
        gotItCheckbox.checked = flashcardGotItList.includes(flashcardIndex);
    }
}

function flipFlashcard() {
    const cardEl = document.getElementById("flashcard-box");
    if (cardEl) {
        cardEl.classList.toggle("flipped");
    }
}

function prevFlashcard() {
    if (flashcardIndex > 0) {
        flashcardIndex--;
        renderFlashcard();
    }
}

// Next Flashcard
function nextFlashcard() {
    if (flashcardIndex < flashcardsData.length - 1) {
        flashcardIndex++;
        renderFlashcard();
    }
}

function toggleFlashcardGotIt() {
    const isChecked = document.getElementById("flashcard-known").checked;
    const idx = flashcardGotItList.indexOf(flashcardIndex);
    
    if (isChecked) {
        if (idx === -1) {
            flashcardGotItList.push(flashcardIndex);
        }
    } else {
        if (idx !== -1) {
            flashcardGotItList.splice(idx, 1);
        }
    }

    localStorage.setItem("flashcardGotIt", JSON.stringify(flashcardGotItList));
    loadDashboardData();
}

// Quiz Assessment Engine
function startQuiz() {
    quizState.active = true;
    
    // Shuffle and pick 15 questions from the bank
    const shuffled = [...quizQuestions].sort(() => 0.5 - Math.random());
    quizState.questions = shuffled.slice(0, 15);
    
    quizState.currentIndex = 0;
    quizState.score = 0;
    quizState.answered = false;

    // Toggle panels
    document.getElementById("quiz-welcome").style.display = "none";
    document.getElementById("quiz-play").style.display = "block";
    document.getElementById("quiz-result-panel").style.display = "none";

    renderQuizQuestion();
}

function renderQuizQuestion() {
    const item = quizState.questions[quizState.currentIndex];
    quizState.answered = false;

    document.getElementById("quiz-progress").innerText = `Question ${quizState.currentIndex + 1} of 15`;
    document.getElementById("quiz-score-live").innerText = `Score: ${quizState.score}`;
    
    const questionText = document.getElementById("quiz-question-text");
    questionText.innerHTML = `<span style="color: var(--primary); font-size: 13px; text-transform: uppercase; font-weight:700; display:block; margin-bottom:6px;">${item.module}</span>${item.question}`;

    const choicesContainer = document.getElementById("quiz-choices-container");
    choicesContainer.innerHTML = "";

    item.choices.forEach((choice, idx) => {
        const btn = document.createElement("button");
        btn.className = "choice-btn";
        btn.innerHTML = `<span style="background: rgba(255,255,255,0.06); border-radius:50%; width:24px; height:24px; display:inline-flex; align-items:center; justify-content:center; font-size:11px; font-weight:700; flex-shrink:0;">${String.fromCharCode(65 + idx)}</span> <span style="flex:1;">${choice}</span>`;
        btn.onclick = () => selectQuizChoice(idx);
        choicesContainer.appendChild(btn);
    });

    const exp = document.getElementById("quiz-explanation-box");
    exp.classList.remove("active");
    exp.innerHTML = "";

    document.getElementById("quiz-next-btn").style.display = "none";
}

function selectQuizChoice(choiceIdx) {
    if (quizState.answered) return;
    quizState.answered = true;

    const item = quizState.questions[quizState.currentIndex];
    const choicesContainer = document.getElementById("quiz-choices-container");
    const buttons = choicesContainer.querySelectorAll(".choice-btn");

    buttons.forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === item.answer) {
            btn.classList.add("correct");
        } else if (idx === choiceIdx) {
            btn.classList.add("incorrect");
        }
    });

    if (choiceIdx === item.answer) {
        quizState.score++;
        document.getElementById("quiz-score-live").innerText = `Score: ${quizState.score}`;
    }

    // Render Explanation
    const exp = document.getElementById("quiz-explanation-box");
    exp.innerHTML = `<strong>Explanation:</strong> ${item.explanation}`;
    exp.classList.add("active");

    const nextBtn = document.getElementById("quiz-next-btn");
    nextBtn.style.display = "block";
    if (quizState.currentIndex === 14) {
        nextBtn.innerText = "Finish Quiz";
    } else {
        nextBtn.innerText = "Next Question";
    }
}

function nextQuizQuestion() {
    if (quizState.currentIndex < 14) {
        quizState.currentIndex++;
        renderQuizQuestion();
    } else {
        finishQuiz();
    }
}

function finishQuiz() {
    quizState.active = false;
    document.getElementById("quiz-play").style.display = "none";
    
    const results = document.getElementById("quiz-result-panel");
    results.style.display = "block";

    document.getElementById("result-score-text").innerText = `${quizState.score} / 15`;
    
    const pct = Math.round((quizState.score / 15) * 100);
    const feedbackText = document.getElementById("result-feedback");
    
    if (pct >= 80) {
        feedbackText.innerText = "Excellent Work! You are highly prepared for the assessment. Keep it up!";
        feedbackText.style.color = "var(--accent-teal)";
    } else if (pct >= 50) {
        feedbackText.innerText = "Good effort! Go through the Study Guides and Flashcards once more to boost your score.";
        feedbackText.style.color = "var(--accent-orange)";
    } else {
        feedbackText.innerText = "Need more practice. Review the skipped summaries and focus on high-priority modules (Spring & REST).";
        feedbackText.style.color = "var(--danger)";
    }

    // Save High Score
    if (quizState.score > quizState.highScore) {
        quizState.highScore = quizState.score;
        localStorage.setItem("quizHighScore", quizState.highScore.toString());
    }

    loadDashboardData();
}

function resetQuiz() {
    document.getElementById("quiz-welcome").style.display = "block";
    document.getElementById("quiz-play").style.display = "none";
    document.getElementById("quiz-result-panel").style.display = "none";
}

// Cheat Sheet Controller
const cheatSheetItems = [
    { cat: "Spring Annotations", name: "@Component", desc: "Generic stereotype annotation for any Spring-managed class component." },
    { cat: "Spring Annotations", name: "@Service", desc: "Specialized class component housing the core business logic." },
    { cat: "Spring Annotations", name: "@Repository", desc: "Specialized component for database access handling queries." },
    { cat: "Spring Annotations", name: "@Controller", desc: "Renders standard web UI controllers (MVC structure)." },
    { cat: "Spring Annotations", name: "@RestController", desc: "Combines @Controller and @ResponseBody. Binds return responses directly to JSON." },
    { cat: "Lombok Boilerplate", name: "@Getter / @Setter", desc: "Generates public field getter/setter getter accessors." },
    { cat: "Lombok Boilerplate", name: "@Data", desc: "Lombok shortcut bundling Getter, Setter, Equals, ToString, HashCode and final field Constructor." },
    { cat: "Lombok Boilerplate", name: "@Builder", desc: "Generates fluid, step-by-step Builder design classes." },
    { cat: "Lombok Boilerplate", name: "@Slf4j", desc: "Inserts a SLF4J Logger field dynamically named log." },
    { cat: "JPA & Hibernate", name: "@Entity", desc: "Declares a standard database relational object entity class." },
    { cat: "JPA & Hibernate", name: "@Table", desc: "Defines the exact SQL database table name mapped to the object." },
    { cat: "JPA & Hibernate", name: "@Id", desc: "Specifies the unique primary key column attribute." },
    { cat: "JPA & Hibernate", name: "@GeneratedValue", desc: "Configures the auto-increment strategies (Identity, Sequence, Auto)." },
    { cat: "Git Commands", name: "git init", desc: "Creates a local empty Git repository database." },
    { cat: "Git Commands", name: "git clone <url>", desc: "Downloads a full remote branch repository locally." },
    { cat: "Git Commands", name: "git add .", desc: "Stages all changed files, prepping them for the commit record." },
    { cat: "Git Commands", name: "git commit -m 'msg'", desc: "Records the staged changes into local database history." },
    { cat: "Git Commands", name: "git push", desc: "Sends local commits to the remote hosting server." },
    { cat: "Docker Actions", name: "docker build -t app .", desc: "Packages code into a static runnable Docker Image." },
    { cat: "Docker Actions", name: "docker run -p 80:80 app", desc: "Spins up a local container from the image blueprint." },
    { cat: "Docker Actions", name: "docker ps", desc: "Queries and lists all active running container nodes." },
    { cat: "HTTP Status", name: "200 OK", desc: "Successful request completed." },
    { cat: "HTTP Status", name: "201 Created", desc: "Successful request resulting in a newly created object resource." },
    { cat: "HTTP Status", name: "400 Bad Request", desc: "Client-side syntax validation failure." },
    { cat: "HTTP Status", name: "404 Not Found", desc: "The URL or object requested was not found." },
    { cat: "HTTP Status", name: "500 Internal Error", desc: "Backend database/server operation failure." }
];

function initCheatSheet() {
    const tableBody = document.getElementById("cheatsheet-table-body");
    if (!tableBody) return;

    tableBody.innerHTML = "";
    cheatSheetItems.forEach(item => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td><span class="meta-tag meta-priority" style="background:rgba(59,130,246,0.1); color:var(--primary);">${item.cat}</span></td>
            <td><code>${item.name}</code></td>
            <td>${item.desc}</td>
        `;
        tableBody.appendChild(row);
    });
}

function filterCheatSheet() {
    const query = document.getElementById("csSearch").value.toLowerCase();
    const tableBody = document.getElementById("cheatsheet-table-body");
    if (!tableBody) return;

    tableBody.innerHTML = "";
    const filtered = cheatSheetItems.filter(item => 
        item.cat.toLowerCase().includes(query) ||
        item.name.toLowerCase().includes(query) ||
        item.desc.toLowerCase().includes(query)
    );

    filtered.forEach(item => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td><span class="meta-tag meta-priority" style="background:rgba(59,130,246,0.1); color:var(--primary);">${item.cat}</span></td>
            <td><code>${item.name}</code></td>
            <td>${item.desc}</td>
        `;
        tableBody.appendChild(row);
    });
}
