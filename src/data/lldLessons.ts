import { LessonContent } from '../types/lesson';

export const LLD_LESSONS: Record<string, LessonContent> = {
  'lld-vs-hld': {
    subtopicId: 'lld-vs-hld',
    readTime: '5 min read',
    diagramMode: 'interactive',
    diagramId: 'lld-vs-hld',
    diagramTitle: 'Macro vs. Micro Architectural Zoom',
    diagramCaption:
      'Toggle between High-Level Design (distributed infrastructure) and Low-Level Design (internal classes, interfaces, and concurrency inside one service).',
    summary:
      'High-Level Design (HLD) defines the macro blueprint—how distributed services, databases, caches, and queues interact at scale. Low-Level Design (LLD) zooms inside a single service to design clean classes, interfaces, design patterns, data models, and thread-safe execution.',
    concepts: [
      {
        heading: 'Scope & Primary Artifacts',
        body: 'HLD produces system architecture diagrams, API contracts, capacity estimates, and sharding/replication strategies. LLD produces UML class diagrams, sequence flows, interface hierarchies, schema definitions, and clean extensible code.',
      },
      {
        heading: 'Core Quality Attributes',
        body: 'HLD optimizes for scalability, fault tolerance, global latency, and high availability across machines. LLD optimizes for maintainability, readability, extensibility (SOLID), testability, and thread safety inside a codebase.',
      },
      {
        heading: 'How They Complement Each Other',
        body: 'A scalable HLD cannot rescue spaghetti code inside a service that breaks every time a new payment provider is added. Conversely, pristine OOP code cannot scale to 1M QPS without horizontal partitioning and caching at the HLD layer.',
      },
    ],
    comparison: {
      title: 'Low-Level Design vs. High-Level Design at a Glance',
      leftHeader: 'Low-Level Design (LLD)',
      rightHeader: 'High-Level Design (HLD)',
      rows: [
        {
          dimension: 'Primary Focus',
          left: 'Classes, interfaces, design patterns, SOLID & thread safety',
          right: 'Services, load balancers, caches, queues, sharding & CAP',
        },
        {
          dimension: 'Core Diagrams',
          left: 'UML Class, Sequence, State Machine & ER diagrams',
          right: 'Component topology, data-flow & deployment architecture',
        },
        {
          dimension: 'Key Questions Solved',
          left: 'How do we add a new pricing rule without modifying existing code?',
          right: 'How do we handle 500K requests/sec with < 100ms P99 latency?',
        },
      ],
    },
    whenToUse: [
      'Focus on LLD during machine-coding rounds, feature design specs, and SDK/library architecture where extensibility is paramount.',
      'Focus on HLD when planning cross-service boundaries, storage technologies, traffic spikes, and multi-region reliability.',
    ],
    tradeoffs: [
      'Over-engineering LLD with unnecessary patterns adds indirection and cognitive load for simple CRUD endpoints.',
      'Ignoring LLD while chasing HLD scalability leads to brittle, unmaintainable microservices that slow down every release.',
    ],
    javaSection: {
      title: 'Java Implementation: Inside a Service Boundary (LLD Lens)',
      description:
        'While HLD draws a single box labeled "Booking Service", LLD defines clean interfaces and pluggable strategies inside that box.',
      files: [
        {
          filename: 'BookingServiceLLD.java',
          caption: 'Clean dependency inversion separating booking orchestration from payment and locking details.',
          code: `import java.util.Objects;

public class BookingServiceLLD {

    public interface SeatLockManager {
        boolean tryLock(String showId, String seatId, String userId);
        void release(String showId, String seatId);
    }

    public interface PaymentStrategy {
        boolean pay(String userId, double amount);
    }

    private final SeatLockManager lockManager;
    private final PaymentStrategy paymentStrategy;

    public BookingServiceLLD(SeatLockManager lockManager, PaymentStrategy paymentStrategy) {
        this.lockManager = Objects.requireNonNull(lockManager);
        this.paymentStrategy = Objects.requireNonNull(paymentStrategy);
    }

    public String bookSeat(String showId, String seatId, String userId, double price) {
        if (!lockManager.tryLock(showId, seatId, userId)) {
            throw new IllegalStateException("Seat is currently held by another user");
        }

        try {
            if (!paymentStrategy.pay(userId, price)) {
                lockManager.release(showId, seatId);
                return "PAYMENT_FAILED";
            }
            return "CONFIRMED:" + showId + ":" + seatId;
        } catch (RuntimeException ex) {
            lockManager.release(showId, seatId);
            throw ex;
        }
    }
}`,
        },
      ],
    },
  },

  'lld-framework': {
    subtopicId: 'lld-framework',
    readTime: '6 min read',
    diagramMode: 'interactive',
    diagramId: 'lld-framework',
    diagramTitle: '45-Minute LLD Interview Execution Blueprint',
    diagramCaption:
      'Click each stage in the pipeline to inspect the concrete deliverable, key questions to ask, and recommended time allocation.',
    summary:
      'A structured LLD interview framework prevents jumping prematurely into code. By moving deliberately from ambiguity clarification to domain modeling, extensible interfaces, concurrency guards, and clean implementation, you demonstrate senior engineering judgment.',
    concepts: [
      {
        heading: 'Phase 1–2: Scope First, Model Second',
        body: 'Spend the first 5–8 minutes locking down exact functional requirements, actors, and out-of-scope features. Only then extract core nouns as entities and verbs as service methods—avoiding speculative classes that solve unasked problems.',
      },
      {
        heading: 'Phase 3–4: Extensibility & Concurrency Hotspots',
        body: 'Before writing boilerplate, identify where requirements will change (pricing rules, eviction policies, notification channels) and introduce clean interfaces (Strategy, Factory, Observer). Call out shared mutable state and choose explicit locks or atomic structures.',
      },
      {
        heading: 'Phase 5: Clean, Compilable Core Implementation',
        body: 'Write clean, cohesive classes with meaningful naming, immutable value objects, and guard clauses. Prioritize the core business workflow and edge-case handling over tedious getters and setters.',
      },
    ],
    whenToUse: [
      'Apply this 5-step sequence in 45–60 minute LLD interviews, machine-coding rounds, and real-world engineering RFC design reviews.',
    ],
    tradeoffs: [
      'Spending too long drawing exhaustive UML diagrams can starve time for writing actual working code and handling concurrency edge cases.',
      'Jumping straight into coding without validating requirements often leads to a major mid-interview rewrite.',
    ],
    javaSection: {
      title: 'Java Implementation: Clean Core Skeleton Pattern',
      description:
        'A minimal, interview-ready skeleton illustrating immutable Value Objects, explicit Strategy injection, and clean domain validation.',
      files: [
        {
          filename: 'ParkingTicketWorkflow.java',
          caption: 'Clean domain entry point showing how the 5-step framework translates directly into idiomatic Java.',
          code: `import java.time.Duration;
import java.time.Instant;
import java.util.UUID;

public class ParkingTicketWorkflow {

    public enum VehicleType { MOTORCYCLE, CAR, TRUCK }

    public record Ticket(
        String ticketId,
        String plateNumber,
        VehicleType vehicleType,
        Instant entryTime
    ) {}

    @FunctionalInterface
    public interface PricingStrategy {
        double calculateFee(VehicleType type, Duration parkedDuration);
    }

    private final PricingStrategy pricingStrategy;

    public ParkingTicketWorkflow(PricingStrategy pricingStrategy) {
        this.pricingStrategy = pricingStrategy;
    }

    public Ticket issueTicket(String plateNumber, VehicleType type) {
        if (plateNumber == null || plateNumber.isBlank()) {
            throw new IllegalArgumentException("License plate must not be blank");
        }
        return new Ticket(UUID.randomUUID().toString(), plateNumber, type, Instant.now());
    }

    public double checkout(Ticket ticket, Instant exitTime) {
        if (exitTime.isBefore(ticket.entryTime())) {
            throw new IllegalArgumentException("Exit time cannot precede entry time");
        }
        Duration duration = Duration.between(ticket.entryTime(), exitTime);
        return pricingStrategy.calculateFee(ticket.vehicleType(), duration);
    }
}`,
        },
      ],
    },
  },

  'lld-requirements-actors': {
    subtopicId: 'lld-requirements-actors',
    readTime: '5 min read',
    diagramMode: 'visual',
    diagramId: 'lld-requirements-actors',
    diagramTitle: 'UML Use-Case & Actor Boundary Schematic',
    diagramCaption:
      'Visualizing how primary actors (Customer, Operator) and external systems (Payment Gateway) interact with well-scoped system use cases.',
    summary:
      'Every strong low-level design begins by identifying who interacts with the system (Actors) and what exact capabilities the system must fulfill (Functional Requirements) alongside constraints like concurrency and extensibility (Non-Functional Requirements).',
    concepts: [
      {
        heading: 'Primary vs. Secondary Actors',
        body: 'Primary actors initiate workflows to achieve a goal (e.g., Customer booking a ticket, Admin updating pricing). Secondary actors are external services the system invokes to complete a use case (e.g., Payment Gateway, SMS Provider).',
      },
      {
        heading: 'Turning Ambiguity into Explicit Contracts',
        body: 'Vague prompts like "Design a Parking Lot" hide crucial design forks: Are there multiple floors? Multiple entry gates issuing tickets concurrently? Dynamic hourly pricing? Clarifying 5–6 targeted questions immediately shapes your interfaces.',
      },
      {
        heading: 'Mapping Use Cases to Entry APIs',
        body: 'Each core use case translates cleanly into a public method signature on your Controller or Service facade—ensuring you never build unused classes or forget essential user journeys.',
      },
    ],
    whenToUse: [
      'At the start of every LLD problem or product feature specification to establish a shared contract before designing classes.',
    ],
    tradeoffs: [
      'Over-scoping requirements ("let us also add loyalty points, valet routing, and EV charging") dilutes depth on the core problem.',
      'Under-clarifying concurrency requirements (e.g., two customers booking the last seat simultaneously) causes critical design flaws later.',
    ],
    javaSection: {
      title: 'Java Implementation: Use-Case Driven Service Contracts',
      description:
        'Translating identified actors and use cases directly into role-segregated Java interfaces (aligning with Interface Segregation).',
      files: [
        {
          filename: 'UseCaseContracts.java',
          caption: 'Segregated actor interfaces mapped 1-to-1 from use-case discovery.',
          code: `import java.util.List;

public class UseCaseContracts {

    public record ShowSeat(String seatId, boolean available, double price) {}
    public record BookingReceipt(String bookingId, List<String> seatIds, double totalPaid) {}

    // Primary Actor: Customer Use Cases
    public interface CustomerBookingUseCase {
        List<ShowSeat> browseAvailableSeats(String showId);
        BookingReceipt reserveSeats(String userId, String showId, List<String> seatIds);
        void cancelBooking(String userId, String bookingId);
    }

    // Primary Actor: Theater Admin Use Cases
    public interface TheaterAdminUseCase {
        void addShow(String movieId, String screenId, long startEpochMillis);
        void updateSeatPricing(String showId, String tier, double newPrice);
    }

    // Secondary Actor: External Payment Gateway Port
    public interface PaymentGatewayPort {
        boolean authorizePayment(String userId, double amount, String idempotencyKey);
    }
}`,
        },
      ],
    },
  },

  'lld-domain-modeling': {
    subtopicId: 'lld-domain-modeling',
    readTime: '6 min read',
    diagramMode: 'interactive',
    diagramId: 'lld-domain-modeling',
    diagramTitle: 'Domain Entities, Value Objects & Aggregate Boundaries',
    diagramCaption:
      'Toggle between bounded contexts (Catalog, Reservation, Billing) to inspect Aggregate Roots, immutable Value Objects, and clean boundary rules.',
    summary:
      'Domain modeling translates real-world problem statements into cohesive software abstractions. Distinguishing Entities (defined by identity), Value Objects (defined by immutable attributes), and Aggregate Roots keeps invariants enforceable and prevents tangled object graphs.',
    concepts: [
      {
        heading: 'Entities vs. Value Objects',
        body: 'An Entity has a persistent unique identity that survives state changes (e.g., User, Order, ParkingSpot). A Value Object has no identity of its own, is immutable, and is compared purely by value (e.g., Money, DateRange, GeoCoordinate).',
      },
      {
        heading: 'Aggregate Roots Protect Invariants',
        body: 'An Aggregate groups closely related objects behind a single entry point called the Aggregate Root (e.g., Order owns OrderItems). External classes may only mutate items through Order methods so invariants like "cannot add items to a shipped order" can never be bypassed.',
      },
      {
        heading: 'Keep Domain Models Rich, Not Anemic',
        body: 'Avoid dumping all behavior into giant procedural Service classes while leaving entities as dumb getter/setter bags. Place state transitions and invariant checks directly on the domain entity that owns the data.',
      },
    ],
    whenToUse: [
      'Whenever designing complex business rules, state transitions, financial ledgers, booking workflows, or multi-entity systems.',
    ],
    tradeoffs: [
      'Making aggregates too large creates lock contention when multiple threads modify unrelated child records.',
      'Referencing other aggregates by direct object pointers instead of IDs leads to tight coupling and lazy-loading headaches.',
    ],
    javaSection: {
      title: 'Java Implementation: Rich Aggregate Root & Immutable Value Object',
      description:
        'Shows an immutable Money value object (Java record) alongside an Order aggregate root that strictly enforces business invariants.',
      files: [
        {
          filename: 'Money.java',
          caption: 'Immutable Value Object enforcing currency safety and non-negative amounts.',
          code: `import java.math.BigDecimal;
import java.util.Currency;
import java.util.Objects;

public record Money(BigDecimal amount, Currency currency) {

    public Money {
        Objects.requireNonNull(amount, "amount is required");
        Objects.requireNonNull(currency, "currency is required");
        if (amount.compareTo(BigDecimal.ZERO) < 0) {
            throw new IllegalArgumentException("Money amount cannot be negative");
        }
    }

    public Money add(Money other) {
        if (!this.currency.equals(other.currency)) {
            throw new IllegalArgumentException("Cannot add mismatched currencies");
        }
        return new Money(this.amount.add(other.amount), this.currency);
    }

    public Money multiply(int quantity) {
        if (quantity < 0) {
            throw new IllegalArgumentException("Quantity cannot be negative");
        }
        return new Money(this.amount.multiply(BigDecimal.valueOf(quantity)), this.currency);
    }
}`,
        },
        {
          filename: 'OrderAggregate.java',
          caption: 'Aggregate Root protecting line items and lifecycle invariants.',
          code: `import java.math.BigDecimal;
import java.util.*;

public class OrderAggregate {

    public enum Status { DRAFT, CONFIRMED, CANCELLED }
    public record LineItem(String sku, int quantity, Money unitPrice) {}

    private final String orderId;
    private final Currency currency;
    private final List<LineItem> items = new ArrayList<>();
    private Status status = Status.DRAFT;

    public OrderAggregate(String orderId, Currency currency) {
        this.orderId = Objects.requireNonNull(orderId);
        this.currency = Objects.requireNonNull(currency);
    }

    public void addItem(String sku, int quantity, Money unitPrice) {
        if (status != Status.DRAFT) {
            throw new IllegalStateException("Cannot modify order in state: " + status);
        }
        if (quantity <= 0) {
            throw new IllegalArgumentException("Quantity must be positive");
        }
        items.add(new LineItem(sku, quantity, unitPrice));
    }

    public void confirm() {
        if (items.isEmpty()) {
            throw new IllegalStateException("Cannot confirm an empty order");
        }
        this.status = Status.CONFIRMED;
    }

    public Money total() {
        Money sum = new Money(BigDecimal.ZERO, currency);
        for (LineItem item : items) {
            sum = sum.add(item.unitPrice().multiply(item.quantity()));
        }
        return sum;
    }

    public List<LineItem> items() {
        return Collections.unmodifiableList(items);
    }

    public String orderId() { return orderId; }
    public Status status() { return status; }
}`,
        },
      ],
    },
  },

  'lld-oop-pillars': {
    subtopicId: 'lld-oop-pillars',
    readTime: '6 min read',
    diagramMode: 'interactive',
    diagramId: 'lld-oop-pillars',
    diagramTitle: 'Interactive Four Pillars of OOP Visualizer',
    diagramCaption:
      'Select each pillar below to see how Encapsulation, Abstraction, Inheritance, and Polymorphism shape class relationships and runtime dispatch.',
    summary:
      'The four pillars of Object-Oriented Programming—Encapsulation, Abstraction, Inheritance, and Polymorphism—form the structural foundation of every design pattern and extensible low-level system.',
    concepts: [
      {
        heading: 'Encapsulation & Abstraction',
        body: 'Encapsulation hides internal mutable state behind private fields and controlled methods so invariants stay intact. Abstraction hides implementation complexity behind clean interfaces—callers depend on what a component does, not how it does it.',
      },
      {
        heading: 'Inheritance vs. Composition',
        body: 'Inheritance models strict "is-a" hierarchies to share common contracts and behavior across subtypes. However, deep inheritance trees create fragile base classes; prefer interface implementation plus object composition ("has-a") for flexible reuse.',
      },
      {
        heading: 'Runtime Polymorphism (Dynamic Dispatch)',
        body: 'Polymorphism allows a single interface reference (e.g., NotificationChannel) to invoke different concrete implementations (Email, SMS, Push) at runtime—eliminating brittle if/else chains and unlocking the Open/Closed Principle.',
      },
    ],
    whenToUse: [
      'Use Encapsulation everywhere to protect domain invariants.',
      'Use Abstraction + Polymorphism wherever multiple interchangeable behaviors exist (payments, storage backends, notification channels, pricing rules).',
    ],
    tradeoffs: [
      'Overusing deep multi-level inheritance couples subclasses tightly to parent internals and makes refactoring risky.',
      'Premature abstraction (creating interfaces for classes that will only ever have one implementation) adds boilerplate without benefit.',
    ],
    javaSection: {
      title: 'Java Implementation: All Four OOP Pillars Working Together',
      description:
        'A cohesive Notification Dispatcher showcasing Encapsulation (private validated state), Abstraction (interface), Inheritance (shared base channel), and Polymorphism (dynamic dispatch).',
      files: [
        {
          filename: 'NotificationSystemOOP.java',
          caption: 'Clean Java example illustrating all four pillars without artificial boilerplate.',
          code: `import java.util.List;
import java.util.Objects;

public class NotificationSystemOOP {

    // 1. ABSTRACTION: Contract hides delivery transport details
    public interface NotificationChannel {
        void send(String recipient, String message);
    }

    // 2. ENCAPSULATION + 3. INHERITANCE: Shared validation & protected state
    public static abstract class BaseChannel implements NotificationChannel {
        private final String providerName;

        protected BaseChannel(String providerName) {
            this.providerName = Objects.requireNonNull(providerName);
        }

        public String providerName() {
            return providerName;
        }

        @Override
        public final void send(String recipient, String message) {
            if (recipient == null || recipient.isBlank()) {
                throw new IllegalArgumentException("Recipient cannot be empty");
            }
            deliver(recipient.trim(), message);
        }

        protected abstract void deliver(String recipient, String message);
    }

    public static final class EmailChannel extends BaseChannel {
        public EmailChannel() { super("SMTP-Relay"); }

        @Override
        protected void deliver(String recipient, String message) {
            System.out.println("[" + providerName() + "] Email -> " + recipient + ": " + message);
        }
    }

    public static final class SmsChannel extends BaseChannel {
        public SmsChannel() { super("Twilio-SMS"); }

        @Override
        protected void deliver(String recipient, String message) {
            System.out.println("[" + providerName() + "] SMS -> " + recipient + ": " + message);
        }
    }

    // 4. POLYMORPHISM: Dispatcher handles any channel via the common interface
    public static void broadcast(List<NotificationChannel> channels, String user, String text) {
        for (NotificationChannel channel : channels) {
            channel.send(user, text); // Dynamic dispatch at runtime
        }
    }
}`,
        },
      ],
    },
  },
};
