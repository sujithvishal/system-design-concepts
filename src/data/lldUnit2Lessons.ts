import { LessonContent } from '../types/lesson';

export const LLD_UNIT2_LESSONS: Record<string, LessonContent> = {
  'lld-class-relationships': {
    subtopicId: 'lld-class-relationships',
    readTime: '6 min read',
    diagramMode: 'interactive',
    diagramId: 'lld-class-relationships',
    diagramTitle: 'Object Lifecycle & Ownership Relationship Tester',
    diagramCaption:
      'Switch between Association, Aggregation, and Composition, then click "Destroy Parent Object" to see whether child objects survive independently or are destroyed with the parent.',
    summary:
      'In Object-Oriented Design, classes collaborate through structural relationships of increasing ownership strength: Association ("uses-a"), Aggregation ("has-a", weak ownership), and Composition ("part-of", strong lifecycle ownership). Choosing the right one prevents memory leaks, dangling references, and accidental coupling.',
    mentalModel: {
      title: 'Doctor, Department, and House Rooms',
      analogy:
        'A Doctor and Patient merely know each other (Association). A University Department has Professors—if the Department closes, the Professors still exist and can join another department (Aggregation). A House is composed of Rooms—if you demolish the House, its Rooms cease to exist (Composition).',
      takeaway:
        'Ask one decisive question: "If the parent object is deleted, does the child object still make sense on its own?" If NO, it is Composition. If YES, it is Aggregation or Association.',
    },
    concepts: [
      {
        heading: 'Association (Peer Collaboration)',
        body: 'Two independent classes interact with each other (uni-directional or bi-directional) without any whole-part hierarchy. Example: Driver drives a Car, or Student enrolls in a Course. Neither owns the lifecycle of the other.',
      },
      {
        heading: 'Aggregation (Weak "Has-A" Ownership)',
        body: 'Represents a whole-part relationship where the child is typically created OUTSIDE the parent and injected via constructor or setter. Multiple parents may reference the child, and destroying the parent leaves the child alive. Drawn in UML with a hollow diamond.',
      },
      {
        heading: 'Composition (Strong "Part-Of" Lifecycle Ownership)',
        body: 'The strictest whole-part bond: the parent creates and exclusively owns its children, never exposing direct mutable references externally. When the parent is destroyed (or garbage-collected), its parts die with it. Drawn in UML with a filled diamond.',
      },
    ],
    comparison: {
      title: 'Association vs. Aggregation vs. Composition',
      leftHeader: 'Aggregation (Hollow Diamond ◇)',
      rightHeader: 'Composition (Filled Diamond ◆)',
      rows: [
        {
          dimension: 'Lifecycle Coupling',
          left: 'Independent — child survives parent deletion',
          right: 'Bound — child is created and destroyed with parent',
        },
        {
          dimension: 'Where Child Is Created',
          left: 'Constructed externally and passed in (injected)',
          right: 'Instantiated internally by the parent class',
        },
        {
          dimension: 'Sharing Across Parents',
          left: 'Allowed (e.g., an Employee can belong to two Teams)',
          right: 'Forbidden — exclusive 1-to-N ownership (e.g., Order -> OrderLineItem)',
        },
        {
          dimension: 'Database Cascade Equivalent',
          left: 'ON DELETE SET NULL / separate foreign key table',
          right: 'ON DELETE CASCADE or embedded document',
        },
      ],
    },
    whenToUse: [
      'Use Composition for strict Aggregate Roots (Order owns LineItems, ChessBoard owns Squares, ParkingFloor owns ParkingSpots).',
      'Use Aggregation when grouping independently managed entities (Playlist references Songs, Team references Players).',
      'Use Association for loose runtime collaboration (PaymentProcessor uses FraudDetector).',
    ],
    tradeoffs: [
      'Bi-directional associations (A holds B and B holds A) create synchronization bugs and infinite JSON serialization loops—prefer uni-directional links unless reverse lookup is truly required.',
      'Overusing Composition where entities should be shared leads to duplicate data and stale copies.',
    ],
    interviewChecklist: [
      'Draw the exact UML diamond accurately: hollow diamond on the whole for Aggregation, filled diamond on the whole for Composition.',
      'Show in Java code HOW ownership differs: constructor injection for Aggregation vs. internal instantiation + unmodifiable views for Composition.',
    ],
    javaSection: {
      title: 'Java Implementation: Association, Aggregation & Composition Side-by-Side',
      description:
        'Demonstrates how the three relationships look concretely in Java memory and constructor design.',
      files: [
        {
          filename: 'ClassRelationshipsDemo.java',
          caption: 'Clean Java code highlighting lifecycle ownership differences across all three relationships.',
          code: `import java.util.*;

public class ClassRelationshipsDemo {

    // 1. ASSOCIATION: Independent peers collaborating via method call
    public record Doctor(String name) {
        public String diagnose(Patient patient) {
            return name + " examined " + patient.name();
        }
    }
    public record Patient(String name) {}

    // 2. AGGREGATION (Weak Ownership): Song exists independently of Playlist
    public record Song(String title, String artist) {}

    public static final class Playlist {
        private final String name;
        private final List<Song> tracks = new ArrayList<>();

        public Playlist(String name) { this.name = name; }

        // Externally created Song is injected; deleting Playlist does NOT delete Song
        public void addTrack(Song existingSong) {
            tracks.add(Objects.requireNonNull(existingSong));
        }

        public List<Song> tracks() { return Collections.unmodifiableList(tracks); }
        public String name() { return name; }
    }

    // 3. COMPOSITION (Strong Ownership): Room cannot exist without its House
    public static final class House {
        public record Room(String label, int sqFt) {}

        private final String address;
        private final List<Room> rooms = new ArrayList<>();

        public House(String address) {
            this.address = address;
            // Rooms are instantiated internally and exclusively owned by this House
            this.rooms.add(new Room("Living Room", 320));
            this.rooms.add(new Room("Kitchen", 180));
        }

        public void addRoom(String label, int sqFt) {
            rooms.add(new Room(label, sqFt));
        }

        public List<Room> rooms() { return Collections.unmodifiableList(rooms); }
        public String address() { return address; }
    }
}`,
        },
      ],
    },
  },

  'lld-interfaces-abstract': {
    subtopicId: 'lld-interfaces-abstract',
    readTime: '6 min read',
    diagramMode: 'interactive',
    diagramId: 'lld-interfaces-abstract',
    diagramTitle: 'Interface vs. Abstract Class Decision Navigator',
    diagramCaption:
      'Answer three quick architectural questions about your abstraction to get an instant recommendation plus the exact Java design pattern fit.',
    summary:
      'Both Interfaces and Abstract Classes enable abstraction and polymorphism in Java, yet they model fundamentally different intents. An Interface defines a capability contract ("can-do") that unrelated classes can implement, while an Abstract Class defines a shared family skeleton ("is-a") holding common state and template logic.',
    mentalModel: {
      title: 'Driver\'s License vs. Vehicle Chassis',
      analogy:
        'An Interface is like a "Flyable" certification—a Bird, an Airplane, and a Drone share zero ancestry yet all fulfill the fly() contract. An Abstract Class is a shared Vehicle chassis with common engine state and fuel gauges that Car and Truck inherit and specialize.',
      takeaway:
        'Favor Interfaces for public behavioral contracts (and multiple capability mix-ins). Use Abstract Classes internally to deduplicate shared state and Template Method skeletons.',
    },
    concepts: [
      {
        heading: 'Multiple Inheritance of Type vs. Single Class Inheritance',
        body: 'Java restricts every class to extending at most ONE superclass (preventing the Diamond Problem of ambiguous state), while allowing a class to implement MANY interfaces (e.g., Comparable, AutoCloseable, Retryable).',
      },
      {
        heading: 'State Ownership & Constructors',
        body: 'Abstract classes can declare mutable instance fields, constructors, and protected helper methods to enforce shared invariants across subclasses. Interfaces can only hold public static final constants—never per-instance mutable state.',
      },
      {
        heading: 'Modern Java: Default Methods & Sealed Hierarchies',
        body: 'Since Java 8+, interfaces support default and private helper methods for backward-compatible API evolution. Since Java 17+, sealed interfaces and abstract classes let you restrict exactly which implementations are permitted—enabling exhaustive pattern matching.',
      },
    ],
    comparison: {
      title: 'Java Interface vs. Abstract Class Matrix',
      leftHeader: 'Interface ("Can-Do" Contract)',
      rightHeader: 'Abstract Class ("Is-A" Base Skeleton)',
      rows: [
        {
          dimension: 'Instance State & Constructors',
          left: 'No mutable instance fields; no constructors',
          right: 'Supports private/protected instance fields & constructors',
        },
        {
          dimension: 'Multiple Inheritance',
          left: 'A class can implement multiple interfaces',
          right: 'A class can extend only one abstract class',
        },
        {
          dimension: 'Access Modifiers',
          left: 'Contract methods are implicitly public (private helpers allowed)',
          right: 'Full control: public, protected, package-private, private',
        },
        {
          dimension: 'Best Pattern Fit',
          left: 'Strategy, Observer, Adapter, Dependency Inversion Ports',
          right: 'Template Method, skeletal base implementations (e.g., AbstractList)',
        },
      ],
    },
    whenToUse: [
      'Combine both: define a clean public Interface (e.g., PaymentProcessor) for callers, and provide an optional AbstractPaymentProcessor skeletal class that concrete providers can extend to share logging, retry, and validation logic.',
      'Use sealed interfaces when modeling a closed algebraic set of domain types (e.g., PaymentResult = Approved | Declined | Pending).',
    ],
    tradeoffs: [
      'Putting too much code in an Abstract Base Class creates the Fragile Base Class problem—a small change to a protected method can subtly break ten subclasses.',
      'Creating an interface for every single concrete class without a real polymorphism need (Foo + FooImpl) adds noise without architectural benefit.',
    ],
    interviewChecklist: [
      'Highlight the idiomatic Java combo: "Interface for the public contract + Skeletal Abstract Class for shared template logic" (just like java.util.List + AbstractList).',
      'Mention Java 17 sealed interfaces when modeling closed states or domain result types.',
    ],
    javaSection: {
      title: 'Java Implementation: Interface Contract + Abstract Skeletal Base',
      description:
        'Demonstrates the gold-standard Java pattern combining an Interface for callers, a skeletal Abstract Class for shared state/Template Method, and multiple capability mix-ins.',
      files: [
        {
          filename: 'PaymentAbstractionDesign.java',
          caption: 'Clean combination of Interface contract, Refundable mix-in, and Abstract skeletal base class.',
          code: `import java.math.BigDecimal;
import java.util.Objects;

public class PaymentAbstractionDesign {

    // 1. Public Capability Interfaces ("Can-Do")
    public interface PaymentProcessor {
        boolean charge(String orderId, BigDecimal amount);
    }

    public interface Refundable {
        boolean refund(String orderId, BigDecimal amount);
    }

    // 2. Skeletal Abstract Class ("Is-A" shared state + Template Method workflow)
    public static abstract class AbstractGatewayProcessor implements PaymentProcessor {
        private final String gatewayName;

        protected AbstractGatewayProcessor(String gatewayName) {
            this.gatewayName = Objects.requireNonNull(gatewayName);
        }

        // Template Method: guarantees validation & audit logging across all subclasses
        @Override
        public final boolean charge(String orderId, BigDecimal amount) {
            if (amount == null || amount.signum() <= 0) {
                throw new IllegalArgumentException("Charge amount must be positive");
            }
            boolean ok = doCharge(orderId, amount);
            System.out.println("[" + gatewayName + "] charge(" + orderId + ") -> " + ok);
            return ok;
        }

        protected abstract boolean doCharge(String orderId, BigDecimal amount);
    }

    // 3. Concrete implementation extending base state AND implementing extra capability
    public static final class StripeProcessor extends AbstractGatewayProcessor implements Refundable {
        public StripeProcessor() { super("Stripe"); }

        @Override
        protected boolean doCharge(String orderId, BigDecimal amount) {
            return true; // Stripe API call
        }

        @Override
        public boolean refund(String orderId, BigDecimal amount) {
            return true; // Stripe refund API call
        }
    }

    // 4. Unrelated capability: GiftCard supports charge, intentionally NOT Refundable
    public static final class GiftCardProcessor extends AbstractGatewayProcessor {
        public GiftCardProcessor() { super("GiftCard"); }

        @Override
        protected boolean doCharge(String orderId, BigDecimal amount) {
            return true;
        }
    }
}`,
        },
      ],
    },
  },

  'lld-uml-class': {
    subtopicId: 'lld-uml-class',
    readTime: '7 min read',
    diagramMode: 'interactive',
    diagramId: 'lld-uml-class',
    diagramTitle: 'Interactive UML Class & Cardinality Blueprint',
    diagramCaption:
      'Click any class box or relationship arrow in this Library Management UML diagram to decode visibility symbols (+, -, #), arrow notation, and cardinality rules (1, 0..*, 1..*).',
    summary:
      'UML Class Diagrams provide a compact visual language to communicate object structure, visibility, inheritance, interfaces, and multiplicity (cardinality) before writing code. Mastering the 6 essential arrow types lets you sketch crystal-clear designs on any whiteboard.',
    mentalModel: {
      title: 'Architectural Floor Plan Before Pouring Concrete',
      analogy:
        'An architect does not start laying bricks to test whether the staircase fits—they draw a standardized floor plan with universal symbols for doors, walls, and dimensions. UML Class Diagrams are that exact floor plan for your Java classes.',
      takeaway:
        'You do not need obscure enterprise UML features—just master 3-compartment class boxes, visibility symbols (+ / - / #), 5 arrow styles, and cardinality labels.',
    },
    concepts: [
      {
        heading: 'Anatomy of a UML Class Box',
        body: 'Every box has three stacked compartments: (1) Class Name and optional stereotype («interface», «abstract», «enum»), (2) Fields with visibility and type (- id: String), and (3) Methods with parameters and return type (+ checkout(cart: Cart): Receipt).',
      },
      {
        heading: 'Decoding the 5 Essential UML Arrows',
        body: 'Solid line + hollow triangle = Inheritance (extends). Dashed line + hollow triangle = Realization (implements). Solid line + filled diamond = Composition. Solid line + hollow diamond = Aggregation. Dashed open arrow = Dependency (temporary parameter/local usage).',
      },
      {
        heading: 'Cardinality (Multiplicity) Tells You the Data Structure',
        body: 'Reading cardinality directly dictates your Java fields: 1 maps to a single non-null field; 0..1 maps to Optional<T>; 0..* or 1..* maps to List<T> or Set<T>; many-to-many (* to *) signals a join entity (like Loan or Enrollment).',
      },
    ],
    deepDive: {
      title: 'Quick UML Symbol & Arrow Cheat Sheet',
      items: [
        {
          label: 'Visibility Prefixes',
          detail: '+ public (API contract) · - private (encapsulated field) · # protected (subclass hook) · ~ package-private.',
          metric: '+  -  #  ~',
        },
        {
          label: 'Inheritance vs. Realization',
          detail: 'Hollow closed triangle tip: solid line for class extends class; dashed line for class implements interface.',
          metric: '──▷  vs  - -▷',
        },
        {
          label: 'Multiplicity Markers',
          detail: '1 (exactly one) · 0..1 (optional) · 1..* (at least one) · 0..* or * (zero or many).',
          metric: '1  ·  0..1  ·  1..*',
        },
      ],
    },
    whenToUse: [
      'During Minutes 8–18 of an LLD interview to align visually with your interviewer on classes, relationships, and patterns before writing code.',
      'Inside RFCs and onboarding docs to give engineers a 10-second mental map of a domain module.',
    ],
    tradeoffs: [
      'Listing every getter, setter, and trivial helper in UML clutters the diagram—only show core state fields and meaningful domain behavior.',
      'Static class diagrams show structure well, but cannot express time ordering or state transitions (use Sequence and State diagrams for those).',
    ],
    interviewChecklist: [
      'Always annotate cardinality (1 to 1..*, 1 to 0..*) on relationship lines—it proves you thought about edge cases like empty lists or optional fields.',
      'Mark interfaces explicitly with «interface» and abstract classes in italics or with «abstract».',
    ],
    javaSection: {
      title: 'Java Implementation: 1-to-1 Translation from the Library UML Diagram',
      description:
        'Shows how each UML relationship (Composition, Aggregation, Realization, and Cardinality) maps cleanly to Java fields and types.',
      files: [
        {
          filename: 'LibraryUmlTranslation.java',
          caption: 'Direct Java mapping of Library ◆── BookCopy (1..*), Member ── Loan (0..*), and FinePolicy realization.',
          code: `import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.*;

public class LibraryUmlTranslation {

    // <<interface>> FinePolicy (Realization: dashed arrow with hollow triangle)
    public interface FinePolicy {
        double calculateFine(long overdueDays);
    }

    public static final class StandardFinePolicy implements FinePolicy {
        @Override
        public double calculateFine(long overdueDays) {
            return overdueDays <= 0 ? 0.0 : overdueDays * 1.50;
        }
    }

    // Entity with 1..* Composition owned by LibraryCatalog
    public record BookCopy(String barcode, String isbn, boolean available) {}

    // Join Entity resolving Many-to-Many between Member and BookCopy
    public record Loan(
        String loanId,
        String memberId,
        String barcode,
        LocalDate dueDate,
        Optional<LocalDate> returnedDate // 0..1 cardinality -> Optional<T>
    ) {
        public double computeFine(LocalDate asOf, FinePolicy policy) { // Dependency on FinePolicy
            LocalDate effectiveEnd = returnedDate.orElse(asOf);
            long overdue = ChronoUnit.DAYS.between(dueDate, effectiveEnd);
            return policy.calculateFine(overdue);
        }
    }

    // Aggregate Root: LibraryBranch (1) ◆── (0..*) BookCopy
    public static final class LibraryBranch {
        private final String branchId;
        private final Map<String, BookCopy> copies = new HashMap<>(); // Composition

        public LibraryBranch(String branchId) { this.branchId = branchId; }

        public void registerCopy(String barcode, String isbn) {
            copies.put(barcode, new BookCopy(barcode, isbn, true));
        }

        public Optional<BookCopy> findCopy(String barcode) {
            return Optional.ofNullable(copies.get(barcode));
        }

        public String branchId() { return branchId; }
    }
}`,
        },
      ],
    },
  },

  'lld-uml-sequence-state': {
    subtopicId: 'lld-uml-sequence-state',
    readTime: '7 min read',
    diagramMode: 'interactive',
    diagramId: 'lld-uml-sequence',
    diagramTitle: 'Interactive Sequence Diagram: Checkout & Payment Flow',
    diagramCaption:
      'Step through the time-ordered messages across Client, OrderService, InventoryLock, and PaymentGateway to see synchronous calls, guarded branches, and rollback compensation.',
    secondaryDiagram: {
      diagramMode: 'interactive',
      diagramId: 'lld-uml-state-machine',
      diagramTitle: 'Interactive Finite State Machine: Order Lifecycle',
      diagramCaption:
        'Trigger real domain events (Pay, Ship, Deliver, Cancel, Refund) to observe valid state transitions and how invalid transitions are strictly rejected.',
    },
    summary:
      'While Class Diagrams capture static structure, Behavioral UML Diagrams capture how the system moves over time. Sequence Diagrams trace chronological method calls across objects, Activity Diagrams map branching workflows and parallel forks, and State Machine Diagrams enforce valid lifecycle transitions for stateful entities.',
    mentalModel: {
      title: 'Static Blueprint vs. Choreography Script & Traffic Lights',
      analogy:
        'A Class Diagram is the cast list of a play. A Sequence Diagram is the exact script showing who speaks to whom line by line. A State Machine Diagram is a traffic light controller—guaranteeing you can transition Green -> Yellow -> Red, and NEVER jump illegally from Cancelled to Shipped.',
      takeaway:
        'Whenever a problem involves multi-step workflows (checkout, elevator dispatch, ATM withdrawal) or strict lifecycles (Vending Machine, Order, Booking), behavioral diagrams catch race conditions and illegal state bugs before you code.',
    },
    concepts: [
      {
        heading: 'Sequence Diagrams (Chronological Interactions)',
        body: 'Objects sit across the top with vertical dashed lifelines; time flows strictly downward. Solid arrowheads show synchronous calls; dashed return arrows show responses; alt/opt frames show conditional branches (e.g., Payment Approved vs. Payment Declined rollback).',
      },
      {
        heading: 'Activity Diagrams (Workflows & Parallel Forks)',
        body: 'Model end-to-end business processes as flowcharts with decision diamonds, swimlanes (who owns each step), and fork/join bars for concurrent tasks—ideal for visualizing approval pipelines or parallel order fulfillment.',
      },
      {
        heading: 'State Machine Diagrams (Valid Lifecycle Rules)',
        body: 'Define a finite set of states, events/triggers, guard conditions, and allowed transitions. Translating a State Machine directly into Java enums or the State Pattern eliminates sprawling if/else flags like isPaid && !isCancelled && !isShipped.',
      },
    ],
    comparison: {
      title: 'Choosing the Right Behavioral Diagram',
      leftHeader: 'Sequence Diagram',
      rightHeader: 'State Machine Diagram',
      rows: [
        {
          dimension: 'Primary Axis',
          left: 'Time-ordered message passing across multiple objects/services',
          right: 'Lifecycle states and legal transitions of a SINGLE core entity',
        },
        {
          dimension: 'Bugs It Catches',
          left: 'Missing rollbacks, deadlock ordering, chattiness, race windows',
          right: 'Illegal transitions (e.g., refunding an unpaid draft or double-shipping)',
        },
        {
          dimension: 'Classic LLD Use Cases',
          left: 'BookMyShow seat lock + payment, Uber ride matching',
          right: 'Vending Machine, ATM, Order lifecycle, Elevator movement state',
        },
      ],
    },
    whenToUse: [
      'Draw a Sequence Diagram for concurrency-sensitive multi-actor flows (seat reservation, distributed checkout, OAuth login).',
      'Draw a State Machine Diagram whenever an entity has >= 3 distinct lifecycle states with strict transition rules.',
    ],
    tradeoffs: [
      'Encoding state machines with ad-hoc boolean flags (isLocked, isConfirmed, isRefunded) creates 2^N combinations where half are impossible invalid states.',
      'Drawing full UML State Patterns with separate classes per state is clean for rich behavior, whereas a compact enum transition table is better for straightforward lifecycle checks.',
    ],
    interviewChecklist: [
      'In Sequence Diagrams, explicitly include the failure/compensation branch (e.g., releasing a seat lock when payment fails).',
      'In State Machines, define terminal states clearly (DELIVERED, REFUNDED, CANCELLED) so invalid post-terminal transitions throw clean domain exceptions.',
    ],
    javaSection: {
      title: 'Java Implementation: Explicit Finite State Machine for Order Lifecycle',
      description:
        'Translates the State Machine diagram directly into a type-safe Java Enum with an explicit transition matrix—making illegal transitions impossible.',
      files: [
        {
          filename: 'OrderStateMachine.java',
          caption: 'Declarative, bug-proof state machine guarding every Order lifecycle transition.',
          code: `import java.util.*;

public class OrderStateMachine {

    public enum OrderState {
        CREATED, PAID, SHIPPED, DELIVERED, CANCELLED, REFUNDED
    }

    public enum OrderEvent {
        PAY, SHIP, DELIVER, CANCEL, REFUND
    }

    private static final Map<OrderState, Map<OrderEvent, OrderState>> TRANSITIONS = Map.of(
        OrderState.CREATED,   Map.of(OrderEvent.PAY, OrderState.PAID, OrderEvent.CANCEL, OrderState.CANCELLED),
        OrderState.PAID,      Map.of(OrderEvent.SHIP, OrderState.SHIPPED, OrderEvent.REFUND, OrderState.REFUNDED),
        OrderState.SHIPPED,   Map.of(OrderEvent.DELIVER, OrderState.DELIVERED),
        OrderState.DELIVERED, Map.of(OrderEvent.REFUND, OrderState.REFUNDED),
        OrderState.CANCELLED, Map.of(),
        OrderState.REFUNDED,  Map.of()
    );

    private final String orderId;
    private OrderState currentState = OrderState.CREATED;

    public OrderStateMachine(String orderId) {
        this.orderId = Objects.requireNonNull(orderId);
    }

    public synchronized OrderState apply(OrderEvent event) {
        OrderState next = TRANSITIONS
            .getOrDefault(currentState, Map.of())
            .get(event);

        if (next == null) {
            throw new IllegalStateException(
                "Illegal transition for order " + orderId + ": cannot apply " + event + " in state " + currentState
            );
        }
        this.currentState = next;
        return currentState;
    }

    public synchronized OrderState state() {
        return currentState;
    }

    public Set<OrderEvent> allowedEvents() {
        return TRANSITIONS.getOrDefault(currentState, Map.of()).keySet();
    }
}`,
        },
      ],
    },
  },
};
