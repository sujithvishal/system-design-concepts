import { LessonContent } from '../types/lesson';

export const HLD_UNIT1_LESSONS: Record<string, LessonContent> = {
  'hld-layered-arch': {
    subtopicId: 'hld-layered-arch',
    readTime: '6 min read',
    diagramMode: 'interactive',
    diagramId: 'hld-layered-arch',
    diagramTitle: 'N-Tier Layered Request Flow & Layer Isolation Explorer',
    diagramCaption:
      'Toggle between Strict (closed) and Relaxed (open) layering, then click any layer to inspect what responsibilities belong inside it and what must stay out.',
    summary:
      'Layered (N-Tier) Architecture organizes software into horizontal strata—typically Presentation, Application/Business, Persistence, and Database—where each layer fulfills a distinct technical responsibility and communicates primarily with the layer directly below it.',
    mentalModel: {
      title: 'The Restaurant Front-of-House vs. Kitchen Model',
      analogy:
        'A diner (Presentation) never walks into the pantry (Database) to grab raw ingredients. Orders flow from waiter to head chef (Business Logic) to pantry stock (Persistence), allowing the kitchen to switch suppliers without changing the menu.',
      takeaway:
        'Horizontal boundaries isolate technical change: swapping your HTTP framework or SQL driver should never force rewrites of core pricing or eligibility rules.',
    },
    simpleExplanation: {
      example:
        'Think about how the food delivery app handles "place order" inside one backend. The request passes through a few floors, and each floor has exactly one job.',
      points: [
        {
          heading: 'The floors',
          body: 'Presentation talks to the outside world (reads the request, sends the response). Business holds the rules (is the restaurant open? what is the total?). Persistence talks to the database. Each floor only talks to the one below it.',
        },
        {
          heading: 'Why bother',
          body: 'A change stays on one floor. Moving from MySQL to Postgres touches only the persistence floor; the pricing rules do not change at all.',
        },
        {
          heading: 'Strict vs. relaxed',
          body: 'Strict means every request walks down every floor. Relaxed lets simple reads skip a floor that would only pass the data along.',
        },
        {
          heading: 'Do not hand out database rows',
          body: 'The controller returns its own response object (a DTO), not the raw database record, so internal fields never leak out by accident.',
        },
        {
          heading: 'The sinkhole smell',
          body: 'If most requests pass straight through the business floor without any rule being applied, that floor is adding work without adding value.',
        },
      ],
      remember:
        'Adding one field often means touching every floor (request, service, entity, migration). That is the price of clean separation.',
    },
    concepts: [
      {
        heading: 'Strict (Closed) vs. Relaxed (Open) Layers',
        body: 'In closed layering, a request must pass sequentially through every adjacent layer, maximizing isolation and enforceability. In open layering, read-only queries may bypass pure pass-through layers to avoid boilerplate, trading strict isolation for lower overhead.',
      },
      {
        heading: 'Preventing the Sinkhole Anti-Pattern',
        body: 'When 80%+ of requests simply pass through a service layer without executing any validation, transformation, or business rule, the architecture becomes an "architecture sinkhole"—adding latency, DTO mapping, and maintenance friction with zero domain value.',
      },
      {
        heading: 'DTO Boundaries & Leak Prevention',
        body: 'Never expose ORM/database entity classes directly in REST controllers. Mapping cleanly to Request/Response DTOs at the Presentation boundary prevents accidental over-posting vulnerabilities, lazy-loading exceptions, and brittle schema coupling.',
      },
    ],
    deepDive: {
      title: 'Layer Responsibility Blueprint',
      subtitle: 'Keep each tier laser-focused to prevent domain logic from leaking into controllers or SQL queries.',
      items: [
        {
          label: 'Presentation / Controller Layer',
          detail: 'HTTP parsing, schema validation, authentication extraction, rate-limit headers, and DTO serialization. Zero business rules.',
          metric: 'HTTP / gRPC Edge',
        },
        {
          label: 'Business / Domain Service Layer',
          detail: 'Core invariants, pricing formulas, workflow orchestration, transaction boundaries, and authorization checks.',
          metric: 'Core Invariants',
        },
        {
          label: 'Persistence / Repository Layer',
          detail: 'SQL/NoSQL queries, ORM mapping, connection pooling, and optimistic locking retry semantics.',
          metric: 'Data Access',
        },
      ],
    },
    whenToUse: [
      'Standard CRUD-heavy enterprise applications, admin portals, and early-stage monoliths where teams benefit from a universally understood folder and mental structure.',
      'Projects with clear technical specialization (e.g., dedicated frontend/API engineers and database specialists).',
    ],
    tradeoffs: [
      'A single feature change (adding one field) often ripples across all layers—DTO, Controller, Service, Entity, Repository, and Migration.',
      'Traditional top-down layering naturally makes Business Logic depend on Persistence, which can couple domain tests to database schemas unless inverted.',
    ],
    interviewChecklist: [
      'Call out why Controllers must not talk directly to Repositories for write paths (invariants and transactions get duplicated).',
      'Mention the Architecture Sinkhole anti-pattern and how CQRS or Hexagonal Architecture solves database-centric coupling.',
    ],
    javaSection: {
      title: 'Java Implementation: Clean 3-Layer Order Creation Slice',
      description:
        'Shows strict separation between HTTP DTOs (Presentation), invariant validation (Business Service), and storage abstraction (Persistence).',
      files: [
        {
          filename: 'LayeredOrderSlice.java',
          caption: 'Presentation, Business, and Persistence layers with clean DTO boundaries.',
          code: `import java.math.BigDecimal;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

public class LayeredOrderSlice {

    // --- Presentation Layer DTOs ---
    public record CreateOrderRequest(String customerId, String sku, int quantity) {}
    public record OrderResponse(String orderId, BigDecimal total, String status) {}

    // --- Persistence Layer Entity & Repository ---
    public record OrderRecord(String id, String customerId, String sku, int qty, BigDecimal total) {}

    public interface OrderRepository {
        void save(OrderRecord record);
        Optional<OrderRecord> findById(String id);
    }

    public static final class InMemoryOrderRepository implements OrderRepository {
        private final Map<String, OrderRecord> store = new ConcurrentHashMap<>();

        @Override
        public void save(OrderRecord record) { store.put(record.id(), record); }

        @Override
        public Optional<OrderRecord> findById(String id) { return Optional.ofNullable(store.get(id)); }
    }

    // --- Business Layer (Owns Domain Rules & Pricing) ---
    public static final class OrderService {
        private final OrderRepository repository;
        private final Map<String, BigDecimal> priceCatalog;

        public OrderService(OrderRepository repository, Map<String, BigDecimal> priceCatalog) {
            this.repository = repository;
            this.priceCatalog = priceCatalog;
        }

        public OrderRecord createOrder(String customerId, String sku, int quantity) {
            if (quantity <= 0 || quantity > 50) {
                throw new IllegalArgumentException("Quantity must be between 1 and 50");
            }
            BigDecimal unitPrice = priceCatalog.get(sku);
            if (unitPrice == null) {
                throw new IllegalArgumentException("Unknown SKU: " + sku);
            }
            BigDecimal total = unitPrice.multiply(BigDecimal.valueOf(quantity));
            OrderRecord record = new OrderRecord(UUID.randomUUID().toString(), customerId, sku, quantity, total);
            repository.save(record);
            return record;
        }
    }

    // --- Presentation Layer Controller ---
    public static final class OrderController {
        private final OrderService service;

        public OrderController(OrderService service) { this.service = service; }

        public OrderResponse handlePostOrder(CreateOrderRequest req) {
            OrderRecord saved = service.createOrder(req.customerId(), req.sku(), req.quantity());
            return new OrderResponse(saved.id(), saved.total(), "CREATED");
        }
    }
}`,
        },
      ],
    },
  },

  'hld-hexagonal-arch': {
    subtopicId: 'hld-hexagonal-arch',
    readTime: '7 min read',
    diagramMode: 'interactive',
    diagramId: 'hld-hexagonal-arch',
    diagramTitle: 'Ports & Adapters (Hexagonal) Interactive Swapper',
    diagramCaption:
      'Swap Driving Adapters (REST, CLI, Kafka) and Driven Adapters (Postgres, Stripe, In-Memory Test Double) and observe that the core Domain Hexagon never changes a single line.',
    summary:
      'Hexagonal Architecture (Ports & Adapters), introduced by Alistair Cockburn, places pure business logic at the center and isolates it from every external technology—HTTP frameworks, databases, message queues, and third-party APIs—via explicit interfaces (Ports) and swappable implementations (Adapters).',
    mentalModel: {
      title: 'The USB-C Port on a Laptop',
      analogy:
        'Your laptop motherboard (Domain Core) defines a strict USB-C contract (Port). Whether you plug in a monitor, SSD, charger, or test rig (Adapters), the motherboard neither knows nor cares about the hardware vendor inside the cable.',
      takeaway:
        'Dependencies always point INWARD toward the domain. Databases and web frameworks become replaceable plugins rather than the center of your universe.',
    },
    simpleExplanation: {
      example:
        'Imagine the core rules of the food delivery app (how an order is priced, when a refund is allowed) living in a box that knows nothing about the web, the database, or the payment company.',
      points: [
        {
          heading: 'Rules in the middle',
          body: 'Business rules sit in the center and use plain code only: no web framework, no SQL, no payment SDK.',
        },
        {
          heading: 'Ports are sockets',
          body: 'The core says what it needs as interfaces, like "save an order" or "charge a card". These interfaces are the ports.',
        },
        {
          heading: 'Adapters plug in',
          body: 'Real technology plugs into those ports: a Postgres adapter, a payment-provider adapter, a REST controller. To switch payment providers, you write a new adapter and the core does not change.',
        },
        {
          heading: 'Two sides',
          body: 'Driving adapters call into the app (a REST endpoint, a CLI, a Kafka consumer). Driven adapters are called by the app (the database, payments, email).',
        },
        {
          heading: 'Fast tests',
          body: 'Plug in an in-memory adapter instead of a real database and you can test every business rule in milliseconds.',
        },
      ],
      remember:
        'Dependencies point inward: the database code depends on the core, never the other way round. It costs extra mapping code, so skip it for simple CRUD apps.',
    },
    concepts: [
      {
        heading: 'Driving (Primary) vs. Driven (Secondary) Ports',
        body: 'Driving Ports sit on the left side and expose what the application can do (e.g., TransferMoneyUseCase)—invoked by REST controllers, gRPC handlers, or CLI scripts. Driven Ports sit on the right side and declare what the domain needs (e.g., AccountRepositoryPort, FraudCheckPort).',
      },
      {
        heading: 'Inverting the Dependency Arrow',
        body: 'Unlike classic layered architecture where Services import JPA or SQL libraries, Hexagonal Architecture puts repository interfaces INSIDE the domain package. The PostgresAdapter module depends on the domain—not the reverse.',
      },
      {
        heading: 'Millisecond Unit Testing Without Docker',
        body: 'Because the domain has zero framework annotations or network clients, you can plug in deterministic in-memory adapters during testing and run thousands of complex business workflow tests in milliseconds.',
      },
    ],
    comparison: {
      title: 'Traditional Layered vs. Hexagonal Architecture',
      leftHeader: 'Classic Layered (Top-Down)',
      rightHeader: 'Hexagonal (Ports & Adapters)',
      rows: [
        {
          dimension: 'Dependency Direction',
          left: 'UI -> Business -> Persistence -> Database',
          right: 'All outer adapters depend INWARD on Core Domain Ports',
        },
        {
          dimension: 'Framework Coupling',
          left: 'ORM/Spring annotations often leak into domain entities',
          right: 'Core domain is pure Java with zero external framework imports',
        },
        {
          dimension: 'Swapping Infrastructure',
          left: 'Replacing Postgres or REST often ripples into business logic',
          right: 'Write a new Adapter implementing the existing Port interface',
        },
      ],
    },
    whenToUse: [
      'Core business domains with rich rules, long lifespans, and high testability requirements (fintech ledgers, insurance underwriting, booking engines).',
      'Systems that must support multiple entry channels (REST, GraphQL, Kafka consumers, batch jobs) or migrate storage engines safely.',
    ],
    tradeoffs: [
      'Requires extra mapping boilerplate between domain models, persistence entities, and API DTOs—overkill for simple CRUD microservices.',
      'Teams unfamiliar with Dependency Inversion may misplace business logic inside adapters if boundaries are not reviewed.',
    ],
    interviewChecklist: [
      'Distinguish Driving (Inbound/Primary) adapters from Driven (Outbound/Secondary) adapters clearly.',
      'Highlight how the Dependency Rule enables switching from synchronous REST to async Kafka consumers without touching domain code.',
    ],
    javaSection: {
      title: 'Java Implementation: Pure Domain Core with Swappable Adapters',
      description:
        'TransferFundsUseCase depends exclusively on domain ports; Postgres and In-Memory adapters plug into the exact same contract.',
      files: [
        {
          filename: 'TransferDomainPorts.java',
          caption: 'Core domain hexagon: zero Spring, JPA, or HTTP imports.',
          code: `import java.math.BigDecimal;
import java.util.Optional;

public class TransferDomainPorts {

    // Domain Entity
    public record Account(String id, BigDecimal balance) {
        public Account debit(BigDecimal amount) {
            if (balance.compareTo(amount) < 0) {
                throw new IllegalStateException("Insufficient funds in account " + id);
            }
            return new Account(id, balance.subtract(amount));
        }

        public Account credit(BigDecimal amount) {
            return new Account(id, balance.add(amount));
        }
    }

    // Driving (Inbound) Port
    public interface TransferMoneyUseCase {
        void transfer(String fromAccountId, String toAccountId, BigDecimal amount);
    }

    // Driven (Outbound) Ports owned by the Domain
    public interface AccountRepositoryPort {
        Optional<Account> findById(String accountId);
        void save(Account account);
    }

    public interface AuditEventPort {
        void recordTransfer(String fromId, String toId, BigDecimal amount);
    }

    // Pure Application Service implementing the Inbound Port
    public static final class TransferMoneyService implements TransferMoneyUseCase {
        private final AccountRepositoryPort accounts;
        private final AuditEventPort auditPort;

        public TransferMoneyService(AccountRepositoryPort accounts, AuditEventPort auditPort) {
            this.accounts = accounts;
            this.auditPort = auditPort;
        }

        @Override
        public void transfer(String fromId, String toId, BigDecimal amount) {
            if (amount.signum() <= 0) {
                throw new IllegalArgumentException("Transfer amount must be positive");
            }
            if (fromId.equals(toId)) {
                // Without this check, the credit below overwrites the debit and creates money
                throw new IllegalArgumentException("Cannot transfer to the same account");
            }
            Account source = accounts.findById(fromId).orElseThrow();
            Account target = accounts.findById(toId).orElseThrow();

            accounts.save(source.debit(amount));
            accounts.save(target.credit(amount));
            auditPort.recordTransfer(fromId, toId, amount);
        }
    }
}`,
        },
        {
          filename: 'InMemoryAccountAdapter.java',
          caption: 'Driven adapter used for ultra-fast deterministic unit tests (swappable with PostgresAccountAdapter in prod).',
          code: `import java.math.BigDecimal;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

public class InMemoryAccountAdapter implements TransferDomainPorts.AccountRepositoryPort {

    private final Map<String, TransferDomainPorts.Account> table = new ConcurrentHashMap<>();

    public void seed(String accountId, BigDecimal balance) {
        table.put(accountId, new TransferDomainPorts.Account(accountId, balance));
    }

    @Override
    public Optional<TransferDomainPorts.Account> findById(String accountId) {
        return Optional.ofNullable(table.get(accountId));
    }

    @Override
    public void save(TransferDomainPorts.Account account) {
        table.put(account.id(), account);
    }
}`,
        },
      ],
    },
  },

  'hld-ddd': {
    subtopicId: 'hld-ddd',
    readTime: '7 min read',
    diagramMode: 'interactive',
    diagramId: 'hld-ddd',
    diagramTitle: 'Bounded Contexts & Ubiquitous Language Map',
    diagramCaption:
      'Click each Bounded Context to see how the exact same word ("Product" or "Order") means completely different models, fields, and invariants in Sales, Warehouse, and Billing.',
    summary:
      'Domain-Driven Design (DDD) aligns software architecture with real business domains. Rather than forcing one giant universal data model across an entire company, DDD divides complex domains into Bounded Contexts with explicit Ubiquitous Language and Context Mapping contracts.',
    mentalModel: {
      title: 'Why "Order" Means Three Different Things in One Company',
      analogy:
        'To the Storefront team, an Order is a shopping cart with coupons and promo codes. To the Warehouse, it is a pick-list of box dimensions and aisle bins. To Accounting, it is a taxable ledger invoice. Forcing all three into one God-class creates permanent merge conflicts.',
      takeaway:
        'Bounded Contexts are the sharpest tool in system design for drawing clean microservice and module boundaries.',
    },
    simpleExplanation: {
      example:
        'In a food delivery company, "order" means different things to different teams. To the app team it is a cart with coupons, to the kitchen it is a list of dishes to cook, and to finance it is an invoice with tax.',
      points: [
        {
          heading: 'Do not force one model',
          body: 'One giant Order class that tries to suit every team becomes a messy object nobody fully understands, and every team keeps breaking it.',
        },
        {
          heading: 'Bounded contexts',
          body: 'Draw a boundary around each area of the business (Ordering, Kitchen, Billing). Inside each boundary, "order" has one clear meaning and its own model.',
        },
        {
          heading: 'Speak the same words',
          body: 'Developers and business people use the same words (the ubiquitous language) in meetings and in code, so nothing gets lost in translation.',
        },
        {
          heading: 'Translate at the border',
          body: 'When your clean context talks to a messy old system, an anti-corruption layer translates its strange field names into your own words before they get in.',
        },
        {
          heading: 'Aggregates',
          body: 'Group things that must change together (an order and its items) under one root object, and change only one such group per transaction.',
        },
      ],
      remember:
        'Bounded contexts are a great guide for where to split services. For a simple CRUD app, full DDD is overkill.',
    },
    concepts: [
      {
        heading: 'Strategic DDD: Subdomains & Bounded Contexts',
        body: 'Classify the business into Core Subdomains (your competitive advantage—build in-house with top craft), Supporting Subdomains, and Generic Subdomains (auth, email—buy off-the-shelf). Draw a Bounded Context boundary around each cohesive linguistic model.',
      },
      {
        heading: 'Context Mapping & Anti-Corruption Layers (ACL)',
        body: 'When two contexts communicate, define their relationship explicitly: Shared Kernel, Customer-Supplier, Published Language (events/schemas), or an Anti-Corruption Layer (ACL) that translates messy legacy payloads before they pollute your clean domain model.',
      },
      {
        heading: 'Tactical DDD: Aggregates & Domain Events',
        body: 'Inside a context, group Entities and immutable Value Objects under an Aggregate Root that enforces transactional invariants. Communicate across aggregate boundaries asynchronously using Domain Events (e.g., OrderConfirmedEvent) instead of cross-aggregate locks.',
      },
    ],
    deepDive: {
      title: 'Core Strategic & Tactical Building Blocks',
      items: [
        {
          label: 'Ubiquitous Language',
          detail: 'Engineers and domain experts share identical vocabulary in meetings, docs, database schemas, and Java class names—zero mental translation.',
          metric: 'Shared Vocabulary',
        },
        {
          label: 'Anti-Corruption Layer (ACL)',
          detail: 'Dedicated translation facade isolating a modern bounded context from an upstream legacy ERP or third-party vendor schema.',
          metric: 'Boundary Shield',
        },
        {
          label: 'Aggregate Rule of Thumb',
          detail: 'Keep aggregates small, reference other aggregates strictly by ID, and modify only one aggregate per ACID transaction.',
          metric: '1 Tx = 1 Aggregate',
        },
      ],
    },
    whenToUse: [
      'Complex business domains with evolving rules (e-commerce fulfillment, banking, healthcare, logistics, marketplaces).',
      'Decomposing a tangled monolith into modular monolith packages or independently owned microservices.',
    ],
    tradeoffs: [
      'Applying full tactical DDD (Aggregates, Factories, Domain Events, ACLs) to simple reporting dashboards or static CMS apps wastes time.',
      'Requires active collaboration with domain experts; purely technical teams guessing context boundaries often draw them around tech layers instead of business capabilities.',
    ],
    interviewChecklist: [
      'Explain how Bounded Contexts directly inform microservice boundaries and database-per-service ownership.',
      'Mention Anti-Corruption Layers (ACL) whenever integrating with legacy systems or external payment/shipping APIs.',
    ],
    javaSection: {
      title: 'Java Implementation: Anti-Corruption Layer Translating Upstream Context',
      description:
        'Shows how the Fulfillment Bounded Context translates a foreign Sales/Legacy payload into its own clean Ubiquitous Language.',
      files: [
        {
          filename: 'FulfillmentAclTranslator.java',
          caption: 'Anti-Corruption Layer preventing foreign field names and nullable codes from leaking into Fulfillment.',
          code: `import java.util.List;

public class FulfillmentAclTranslator {

    // Foreign upstream payload (e.g., Legacy ERP / Sales Checkout)
    public record LegacyOrderPayload(
        String ord_ref_num,
        String ship_zip,
        int priority_flag, // 1 = standard, 2 = express
        List<String> raw_skus
    ) {}

    // Clean Fulfillment Bounded Context Domain Model
    public enum DispatchPriority { STANDARD, EXPRESS }
    public record PostalCode(String value) {
        public PostalCode {
            if (value == null || value.isBlank()) {
                throw new IllegalArgumentException("Destination postal code required");
            }
        }
    }

    public record ShipmentInstruction(
        String externalOrderId,
        PostalCode destination,
        DispatchPriority priority,
        List<String> pickListSkus
    ) {}

    // Anti-Corruption Layer (ACL)
    public ShipmentInstruction translate(LegacyOrderPayload legacy) {
        DispatchPriority priority = (legacy.priority_flag() == 2)
            ? DispatchPriority.EXPRESS
            : DispatchPriority.STANDARD;

        List<String> cleanSkus = legacy.raw_skus().stream()
            .filter(s -> s != null && !s.isBlank())
            .map(String::trim)
            .toList();

        return new ShipmentInstruction(
            legacy.ord_ref_num(),
            new PostalCode(legacy.ship_zip()),
            priority,
            cleanSkus
        );
    }
}`,
        },
      ],
    },
  },

  'hld-api-gateway-pattern': {
    subtopicId: 'hld-api-gateway-pattern',
    readTime: '6 min read',
    diagramMode: 'interactive',
    diagramId: 'hld-api-gateway-pattern',
    diagramTitle: 'API Gateway Filter Pipeline Simulator',
    diagramCaption:
      'Toggle JWT validity, rate-limit budget, and downstream health to trace how a single request passes through—or short-circuits inside—the API Gateway.',
    summary:
      'An API Gateway acts as the single controlled entry point for external clients into a microservices ecosystem. It centralizes cross-cutting edge concerns—authentication, rate limiting, TLS termination, routing, observability, and protocol translation—so internal services stay focused on business logic.',
    mentalModel: {
      title: 'Airport Security & Immigration Terminal',
      analogy:
        'Passengers (Client requests) do not walk directly onto airplane tarmac gates (Microservices). Everyone passes through one unified terminal that checks passports (JWT Auth), limits crowd flow (Rate Limiting), logs entry (Tracing), and directs them to the right departure gate (Routing).',
      takeaway:
        'Centralizing edge security and traffic policies once at the gateway eliminates duplicating auth and throttling libraries across 40+ services.',
    },
    simpleExplanation: {
      example:
        'The food delivery app has dozens of backend services. Instead of the phone app talking to each one directly, every request goes through one front door: the API gateway.',
      points: [
        {
          heading: 'One front door',
          body: 'The app only knows one address. The gateway looks at the path (/orders, /restaurants) and sends each request to the right service.',
        },
        {
          heading: 'Checks happen once',
          body: 'The gateway checks login tokens, slows down clients sending too many requests (rate limiting), and adds a tracking ID, so no service has to repeat this work.',
        },
        {
          heading: 'Fail fast',
          body: 'A bad token gets a 401 and a flood of requests gets a 429 right at the door, before any service spends effort on them.',
        },
        {
          heading: 'Keep it thin',
          body: 'No business rules in the gateway. Once it starts deciding prices or refunds, it turns into a new monolith that everything depends on.',
        },
      ],
      remember:
        'Every request now passes through the gateway, so run several copies behind a load balancer; otherwise the front door becomes a single point of failure.',
    },
    concepts: [
      {
        heading: 'Cross-Cutting Edge Offloading',
        body: 'The gateway terminates HTTPS/TLS, validates OAuth/JWT signatures, enforces per-tenant rate limits, injects X-Correlation-ID trace headers, and handles CORS—so backend services receive pre-verified identity headers.',
      },
      {
        heading: 'Dynamic Routing & Canary Splits',
        body: 'Path, header, or version-based routing decouples public URLs from internal service topology. Gateways can shift 5% of traffic to a v2 canary deployment or translate public REST calls into internal gRPC requests.',
      },
      {
        heading: 'Avoiding the "Smart Gateway" Anti-Pattern',
        body: 'Never embed complex business logic or multi-service stateful workflows inside the gateway. Keep it lean, horizontally scalable, and stateless so it does not turn into a brittle monolithic bottleneck.',
      },
    ],
    deepDive: {
      title: 'Standard API Gateway Responsibilities',
      items: [
        {
          label: '1. TLS Termination & WAF Inspection',
          detail: 'Decrypts HTTPS at the edge and blocks SQLi, XSS, and malformed payloads before they consume backend CPU.',
          metric: 'Edge Security',
        },
        {
          label: '2. AuthN & Rate Limiting',
          detail: 'Verifies JWT/API Keys and checks Redis token buckets; returns HTTP 401 or 429 immediately without touching upstreams.',
          metric: '401 / 429 Short-Circuit',
        },
        {
          label: '3. Request Routing & Aggregation',
          detail: 'Resolves healthy upstream endpoints via Service Discovery and optionally fans out lightweight read aggregations.',
          metric: 'L7 Routing',
        },
      ],
    },
    whenToUse: [
      'Any microservices architecture exposed to external web, mobile, or partner API consumers.',
      'Systems needing uniform API key management, tiered monetization quotas, and centralized request telemetry.',
    ],
    tradeoffs: [
      'Introduces an extra network hop (typically 1–5ms) and becomes a critical single point of failure if not deployed redundantly across availability zones.',
      'Misconfigured timeouts or bloated transformation plugins inside the gateway can cause cascading latency across every API endpoint.',
    ],
    interviewChecklist: [
      'Always pair an API Gateway with a multi-AZ load balancer in front of it so the gateway itself is never a SPOF.',
      'Clarify the difference between an L7 Load Balancer (traffic distribution) and an API Gateway (auth, quotas, routing, protocol translation).',
    ],
    javaSection: {
      title: 'Java Implementation: Composable API Gateway Filter Chain',
      description:
        'Models the classic Chain-of-Responsibility filter pipeline used in gateways like Spring Cloud Gateway, Envoy, and Kong.',
      files: [
        {
          filename: 'ApiGatewayPipeline.java',
          caption: 'Composable Auth -> Rate Limit -> Upstream Routing gateway filter pipeline.',
          code: `import java.util.*;

public class ApiGatewayPipeline {

    public record HttpRequest(String path, String authToken, String clientIp) {}
    public record HttpResponse(int status, String body) {}

    @FunctionalInterface
    public interface GatewayFilter {
        HttpResponse handle(HttpRequest request, FilterChain next);
    }

    public interface FilterChain {
        HttpResponse proceed(HttpRequest request);
    }

    public static final class GatewayEngine {
        private final List<GatewayFilter> filters;
        private final Map<String, String> routeTable;

        public GatewayEngine(List<GatewayFilter> filters, Map<String, String> routeTable) {
            this.filters = List.copyOf(filters);
            this.routeTable = Map.copyOf(routeTable);
        }

        public HttpResponse execute(HttpRequest request) {
            return invokeAt(0, request);
        }

        private HttpResponse invokeAt(int index, HttpRequest request) {
            if (index < filters.size()) {
                return filters.get(index).handle(request, req -> invokeAt(index + 1, req));
            }
            // Terminal upstream dispatch
            String upstream = routeTable.entrySet().stream()
                .filter(e -> request.path().startsWith(e.getKey()))
                // Longest matching prefix wins; Map.copyOf has no fixed iteration order
                .sorted((a, b) -> Integer.compare(b.getKey().length(), a.getKey().length()))
                .map(Map.Entry::getValue)
                .findFirst()
                .orElse(null);

            if (upstream == null) {
                return new HttpResponse(404, "No upstream route for " + request.path());
            }
            return new HttpResponse(200, "Routed to " + upstream + " -> " + request.path());
        }
    }

    public static GatewayFilter jwtAuthFilter() {
        return (req, next) -> {
            // Demo only: a real gateway also verifies the JWT signature and expiry
            if (req.authToken() == null || !req.authToken().startsWith("Bearer ")) {
                return new HttpResponse(401, "Missing or invalid JWT token");
            }
            return next.proceed(req);
        };
    }

    public static GatewayFilter rateLimitFilter(Set<String> blockedIps) {
        return (req, next) -> {
            if (blockedIps.contains(req.clientIp())) {
                return new HttpResponse(429, "Rate limit exceeded; retry after 60s");
            }
            return next.proceed(req);
        };
    }
}`,
        },
      ],
    },
  },

  'hld-bff-pattern': {
    subtopicId: 'hld-bff-pattern',
    readTime: '6 min read',
    diagramMode: 'interactive',
    diagramId: 'hld-bff-pattern',
    diagramTitle: 'Backend for Frontend (BFF) Payload Tailoring Explorer',
    diagramCaption:
      'Switch between Mobile App, Web Dashboard, and Smart TV clients to see how dedicated BFF layers tailor payload size, parallel aggregation, and caching per experience.',
    summary:
      'The Backend for Frontend (BFF) pattern creates a dedicated, thin backend aggregation layer tailored specifically for each distinct user experience (e.g., iOS/Android Mobile BFF, Web BFF, Partner BFF) instead of forcing every client through one generic one-size-fits-all API.',
    mentalModel: {
      title: 'A Personal Concierge per Guest Type',
      analogy:
        'A runner grabbing a quick snack (Mobile on 4G) needs a compact protein bar in one trip. A banquet host (Desktop Analytics Web App) needs a full 12-course spread with charts. Giving both the exact same giant buffet tray either wastes bandwidth on mobile or starves the desktop UI.',
      takeaway:
        'BFFs push client-specific payload shaping and multi-service fan-out onto fast datacenter networks, leaving mobile and web apps slim and snappy.',
    },
    simpleExplanation: {
      example:
        'The food delivery company has a phone app for customers and a website for restaurant partners. The phone screen needs a small, quick answer; the partner dashboard wants lots of detail.',
      points: [
        {
          heading: 'One backend per kind of screen',
          body: 'Instead of one generic API for everyone, each frontend gets its own small backend: a Mobile BFF and a Web BFF.',
        },
        {
          heading: 'One call instead of five',
          body: 'To show a restaurant page, the phone would otherwise call the menu, prices, reviews, offers, and delivery-time services over a slow mobile network. The BFF makes those calls in parallel inside the data center and returns one small response.',
        },
        {
          heading: 'Only what the screen shows',
          body: 'The Mobile BFF drops heavy fields the phone never displays, saving data and battery.',
        },
        {
          heading: 'Owned by the frontend team',
          body: 'The mobile team changes its BFF whenever the app screen changes, without waiting for the core backend teams.',
        },
        {
          heading: 'Fail softly',
          body: 'If reviews are slow, the BFF still returns the menu and prices and simply leaves the reviews out.',
        },
      ],
      remember:
        'A BFF only gathers and shapes data; real business rules (payments, stock) stay in the core services. The gateway and the BFFs work together, they do not replace each other.',
    },
    concepts: [
      {
        heading: 'Eliminating Over-Fetching & Chatty Mobile Round-Trips',
        body: 'Without a BFF, a mobile product screen might issue 5 sequential HTTP calls over high-latency cellular networks (Product, Pricing, Reviews, Inventory, Recommendations). A Mobile BFF fans out in parallel inside the datacenter (< 5ms RTT) and returns one compact, pruned JSON payload.',
      },
      {
        heading: 'Team Autonomy & Independent UI Velocity',
        body: 'Owned directly by the corresponding frontend/mobile team, a BFF lets iOS engineers evolve screen-specific fields and support older app versions without waiting on core backend teams or breaking the web app.',
      },
      {
        heading: 'Strict Scope: Orchestration Only, Never Core Domain Logic',
        body: 'A BFF aggregates, formats, filters fields, and handles UI-friendly fallbacks (e.g., hiding recommendations if that service times out). Core invariants like payment capture or inventory locking must always remain in downstream domain microservices.',
      },
    ],
    comparison: {
      title: 'Single Generic API Gateway vs. Dedicated BFFs',
      leftHeader: 'Single Generic Gateway',
      rightHeader: 'Backend for Frontend (BFF)',
      rows: [
        {
          dimension: 'Payload Shape',
          left: 'Superset JSON containing fields needed by all clients (over-fetching)',
          right: 'Lean, screen-optimized payload customized per device class',
        },
        {
          dimension: 'Release Coupling',
          left: 'Web and Mobile teams contend over one shared gateway codebase',
          right: 'Each client team deploys its BFF independently',
        },
        {
          dimension: 'Operational Overhead',
          left: 'Single gateway service to maintain and monitor',
          right: 'Multiple BFF services; requires discipline to avoid duplicating business rules',
        },
      ],
    },
    whenToUse: [
      'Products serving fundamentally different client experiences (e.g., bandwidth-constrained Mobile App vs. data-dense Web Console vs. TV/IoT).',
      'Microservices backends where rendering a single screen requires aggregating data from 3+ independent services.',
    ],
    tradeoffs: [
      'Code duplication across BFFs (auth token parsing, HTTP client retries) must be mitigated with shared internal libraries or an upstream API Gateway.',
      'Do not create a separate BFF per OS (iOS vs. Android) if both apps share the exact same UI screens and payload shape.',
    ],
    interviewChecklist: [
      'Show how an API Gateway (edge security/routing) and BFFs (client-specific parallel aggregation) work together rather than being mutually exclusive.',
      'Highlight partial degradation inside a BFF: if Recommendations times out, still return Product + Pricing cleanly.',
    ],
    javaSection: {
      title: 'Java Implementation: Parallel Mobile Product BFF with Graceful Degradation',
      description:
        'Aggregates 3 microservices concurrently on Java virtual threads, strips heavy desktop-only fields, and degrades gracefully if Recommendations fails.',
      files: [
        {
          filename: 'MobileProductBff.java',
          caption: 'Mobile BFF fanning out in parallel and returning a compact screen-ready DTO.',
          code: `import java.util.List;
import java.util.concurrent.*;

public class MobileProductBff {

    public record ProductDetail(String id, String title, String desktopHtmlSpec, String thumbnailUrl) {}
    public record PricingInfo(double price, String currency) {}
    public record MobileProductCard(
        String id,
        String title,
        String thumbnailUrl,
        String formattedPrice,
        List<String> relatedIds
    ) {}

    public interface CatalogClient { ProductDetail fetchProduct(String id); }
    public interface PricingClient { PricingInfo fetchPrice(String id); }
    public interface RecoClient { List<String> fetchRelated(String id); }

    private final CatalogClient catalog;
    private final PricingClient pricing;
    private final RecoClient reco;
    private final ExecutorService pool = Executors.newVirtualThreadPerTaskExecutor();

    public MobileProductBff(CatalogClient catalog, PricingClient pricing, RecoClient reco) {
        this.catalog = catalog;
        this.pricing = pricing;
        this.reco = reco;
    }

    public MobileProductCard getProductScreen(String productId) throws Exception {
        CompletableFuture<ProductDetail> detailF =
            CompletableFuture.supplyAsync(() -> catalog.fetchProduct(productId), pool);
        CompletableFuture<PricingInfo> priceF =
            CompletableFuture.supplyAsync(() -> pricing.fetchPrice(productId), pool);
        // Non-critical widget: degrade to empty list instead of failing the mobile screen
        CompletableFuture<List<String>> recoF =
            CompletableFuture.supplyAsync(() -> reco.fetchRelated(productId), pool)
                .completeOnTimeout(List.of(), 150, TimeUnit.MILLISECONDS)
                .exceptionally(ex -> List.of());

        ProductDetail detail = detailF.get(300, TimeUnit.MILLISECONDS);
        PricingInfo price = priceF.get(300, TimeUnit.MILLISECONDS);
        List<String> related = recoF.join();

        // Omit heavy desktopHtmlSpec to save mobile bandwidth
        return new MobileProductCard(
            detail.id(),
            detail.title(),
            detail.thumbnailUrl(),
            price.currency() + " " + String.format("%.2f", price.price()),
            related
        );
    }
}`,
        },
      ],
    },
  },

  'hld-functional-non-functional': {
    subtopicId: 'hld-functional-non-functional',
    readTime: '6 min read',
    diagramMode: 'interactive',
    diagramId: 'hld-functional-non-functional',
    diagramTitle: 'NFR-to-Architecture Decision Mapper',
    diagramCaption:
      'Toggle real-world Non-Functional Requirements (Ultra-Low Latency, Strong Consistency, Massive Read Scale, High Availability) to see which exact architectural components they mandate.',
    summary:
      'Functional Requirements define WHAT a system must do (features, APIs, user flows). Non-Functional Requirements (NFRs) define HOW WELL the system must perform under scale and failure (latency, availability, consistency, durability, security)—and it is the NFRs that drive 90% of your architectural choices.',
    mentalModel: {
      title: 'Building a Bridge: What vs. How Strong',
      analogy:
        'The functional requirement is simple: "Cars must cross from Bank A to Bank B." The non-functional requirements—"carry 100,000 vehicles/day, survive a 7.5 earthquake, stay open 99.99% of the year"—are what decide between a wooden footbridge and a steel suspension bridge.',
      takeaway:
        'Two systems with identical features (e.g., an internal URL shortener for 50 staff vs. Bitly at 100K RPS) produce completely different architectures purely because of their NFRs.',
    },
    concepts: [
      {
        heading: 'Scoping Functional Requirements (MVP First)',
        body: 'In both real design docs and 45-minute interviews, narrow functional requirements to 3–5 core user journeys (plus explicit out-of-scope items). Each functional requirement maps directly to an API endpoint and core data entity.',
      },
      {
        heading: 'Quantifying NFRs with Numbers',
        body: 'Never write vague adjectives like "fast", "scalable", or "reliable". Quantify every NFR: "P99 read latency < 50ms", "99.99% availability (< 52 min downtime/year)", "Strong consistency for balance debits; eventual consistency (< 2s lag) for news feeds".',
      },
      {
        heading: 'Read-Heavy vs. Write-Heavy Ratios',
        body: 'Identifying the read-to-write ratio early transforms your storage design. A 100:1 read-heavy feed favors aggressive Redis/CDN caching and read replicas; a 1:10 write-heavy telemetry ingest pipeline favors Kafka buffering and LSM-tree storage (Cassandra/ClickHouse).',
      },
    ],
    comparison: {
      title: 'Functional vs. Non-Functional Requirements',
      leftHeader: 'Functional Requirements (WHAT)',
      rightHeader: 'Non-Functional Requirements (HOW WELL)',
      rows: [
        {
          dimension: 'Example (Chat App)',
          left: 'Send 1:1 messages, create group chats, view online presence',
          right: 'Message delivery P99 < 150ms, 99.99% uptime, E2E encryption, 50M DAU',
        },
        {
          dimension: 'Primary Output',
          left: 'REST/WebSocket API specs & domain data models',
          right: 'Caching layers, sharding, replication, CDN, queues & failover topology',
        },
        {
          dimension: 'Verification Method',
          left: 'Unit tests, integration tests, user acceptance testing',
          right: 'Load tests, chaos testing, SLA/SLO dashboards, security audits',
        },
      ],
    },
    whenToUse: [
      'First 5–7 minutes of every system design interview and the very top section of every engineering RFC / Architecture Decision Record (ADR).',
    ],
    tradeoffs: [
      'Demanding maximum scores on every NFR simultaneously (strong consistency + global 20ms latency + 99.999% uptime + low cost) is physically impossible due to CAP/PACELC and speed-of-light constraints.',
      'Skipping NFR quantification leads to arbitrary component soup ("let us throw Kafka and Cassandra at it") without clear justification.',
    ],
    interviewChecklist: [
      'Always clarify Consistency vs. Availability per workflow (e.g., Ticket booking needs strong consistency; view counts tolerate eventual consistency).',
      'Explicitly state your Read:Write ratio and data retention horizon before choosing a database.',
    ],
    javaSection: {
      title: 'Java Implementation: Enforcing Latency & SLA Budgets in Code',
      description:
        'Non-functional requirements are not just slideware—they translate directly into explicit timeout budgets, SLA evaluators, and graceful cutoffs in production Java code.',
      files: [
        {
          filename: 'SloBudgetGuard.java',
          caption: 'Enforces an explicit latency NFR budget across sequential downstream calls using remaining deadline propagation.',
          code: `import java.time.Duration;
import java.time.Instant;
import java.util.concurrent.*;
import java.util.function.Supplier;

public class SloBudgetGuard {

    private final Instant requestDeadline;
    private final ExecutorService executor = Executors.newVirtualThreadPerTaskExecutor();

    public SloBudgetGuard(Duration totalLatencyBudget) {
        this.requestDeadline = Instant.now().plus(totalLatencyBudget);
    }

    public long remainingMillis() {
        return Math.max(0, Duration.between(Instant.now(), requestDeadline).toMillis());
    }

    public <T> T executeWithinBudget(String stageName, Supplier<T> task) {
        long remaining = remainingMillis();
        if (remaining <= 0) {
            throw new IllegalStateException("Latency SLO budget exhausted before " + stageName);
        }

        CompletableFuture<T> future = CompletableFuture.supplyAsync(task, executor);
        try {
            return future.get(remaining, TimeUnit.MILLISECONDS);
        } catch (TimeoutException e) {
            future.cancel(true);
            throw new IllegalStateException("Stage '" + stageName + "' breached remaining SLO (" + remaining + "ms)");
        } catch (Exception e) {
            throw new RuntimeException("Stage '" + stageName + "' failed", e);
        }
    }
}`,
        },
      ],
    },
  },

  'hld-back-of-envelope': {
    subtopicId: 'hld-back-of-envelope',
    readTime: '7 min read',
    diagramMode: 'interactive',
    diagramId: 'hld-back-of-envelope',
    diagramTitle: 'Live Back-of-the-Envelope Capacity Estimator',
    diagramCaption:
      'Adjust Daily Active Users (DAU), actions per user, read:write ratio, and average payload size to compute Average QPS, Peak QPS, Daily/5-Year Storage, and Bandwidth in real time.',
    summary:
      'Back-of-the-envelope estimation uses rounded powers of 10 and simple mental arithmetic to estimate traffic (QPS), storage growth, memory for caching, and network bandwidth before writing a single line of code—revealing whether a system needs 1 database or 100 shards.',
    mentalModel: {
      title: 'Order-of-Magnitude Engineering, Not Accounting',
      analogy:
        'When planning a road trip, you do not need to know if the highway is 412.73 miles or 413.10 miles—you just need to know whether it is 40 miles (1 tank) or 4,000 miles (cross-country flight). System design math only cares about being within 2–3x of reality.',
      takeaway:
        'Round 86,400 seconds/day to 100,000 (10^5). Round 365 days/year to 400 (or 365 -> 3.65 x 10^2). Speed and sanity checks beat four decimal places.',
    },
    concepts: [
      {
        heading: 'The 10^5 Seconds Rule for QPS',
        body: 'Since 1 day = 86,400 seconds (~10^5), dividing daily requests by 100,000 immediately gives Average QPS. Always multiply Average QPS by 2x–5x (commonly 3x) to size for diurnal Peak QPS and flash traffic spikes.',
      },
      {
        heading: 'Storage & Replication Multiplier',
        body: 'Multiply daily writes by average record size (plus index overhead) and retention period (e.g., 5 years). Remember to multiply raw storage by your replication factor (typically 3x across availability zones) to calculate actual disk footprint.',
      },
      {
        heading: 'The 80/20 Rule for Cache Sizing',
        body: 'Most internet workloads follow a Zipf/Pareto distribution where 20% of hot keys generate 80% of traffic. Sizing Redis RAM to hold 20% of daily read volume dramatically slashes primary database load.',
      },
    ],
    deepDive: {
      title: 'Essential Cheat Sheet Numbers to Memorize',
      subtitle: 'Keep these rounded benchmarks ready for instant mental math.',
      items: [
        {
          label: 'Seconds per Day & Month',
          detail: '1 day = 86,400s (~10^5s). 1 month = ~2.5M seconds. 1 year = ~31.5M seconds.',
          metric: '~10^5 sec/day',
        },
        {
          label: 'Powers of 10 Storage Units',
          detail: '1 KB = 10^3 B · 1 MB = 10^6 B · 1 GB = 10^9 B · 1 TB = 10^12 B · 1 PB = 10^15 B.',
          metric: '3 zeros per step',
        },
        {
          label: 'Single Node Rough Capacity',
          detail: 'Typical relational DB handles ~5K–15K simple QPS; single Redis node handles ~100K QPS; single stateless API server handles ~1K–5K QPS.',
          metric: 'Sanity Check',
        },
      ],
    },
    whenToUse: [
      'Right after defining requirements in a system design to justify sharding counts, cache cluster RAM, CDN egress bandwidth, and database engine selection.',
    ],
    tradeoffs: [
      'Spending 15 minutes calculating exact bytes of every boolean column wastes valuable architecture time—aim to finish estimates in 3–4 minutes.',
      'Failing to connect your numbers back to the design (e.g., calculating 80 TB of storage and still drawing a single unsharded Postgres box) defeats the purpose of estimating.',
    ],
    interviewChecklist: [
      'Always state your assumptions aloud ("Assuming 10M DAU, 10 reads and 1 write per user per day, 2 KB per record").',
      'Explicitly translate the resulting QPS and TB numbers into concrete server, cache, and shard counts.',
    ],
    javaSection: {
      title: 'Java Implementation: Reusable Capacity Planning Calculator',
      description:
        'A concise Java utility modeling standard back-of-the-envelope QPS, peak capacity, 5-year replicated storage, and 20% hot-cache RAM sizing.',
      files: [
        {
          filename: 'CapacityEstimator.java',
          caption: 'Computes QPS, peak QPS, storage footprint, and Redis cache memory from high-level workload inputs.',
          code: `public class CapacityEstimator {

    private static final double SECONDS_PER_DAY = 86_400.0;

    public record WorkloadInput(
        long dailyActiveUsers,
        int readsPerUserPerDay,
        int writesPerUserPerDay,
        int avgPayloadBytes,
        double peakMultiplier,
        int replicationFactor,
        int retentionYears
    ) {}

    public record CapacityReport(
        double avgReadQps,
        double peakReadQps,
        double avgWriteQps,
        double dailyStorageGb,
        double replicatedRetentionTb,
        double recommendedCacheGb
    ) {}

    public static CapacityReport estimate(WorkloadInput in) {
        double totalReads = (double) in.dailyActiveUsers() * in.readsPerUserPerDay();
        double totalWrites = (double) in.dailyActiveUsers() * in.writesPerUserPerDay();

        double avgReadQps = totalReads / SECONDS_PER_DAY;
        double peakReadQps = avgReadQps * in.peakMultiplier();
        double avgWriteQps = totalWrites / SECONDS_PER_DAY;

        double dailyRawBytes = totalWrites * in.avgPayloadBytes();
        double dailyStorageGb = dailyRawBytes / 1e9;
        double replicatedRetentionTb =
            (dailyStorageGb * 365.0 * in.retentionYears() * in.replicationFactor()) / 1000.0;

        // 80/20 rule: cache 20% of daily read dataset
        double dailyReadVolumeGb = (totalReads * in.avgPayloadBytes()) / 1e9;
        double recommendedCacheGb = dailyReadVolumeGb * 0.20;

        return new CapacityReport(
            avgReadQps,
            peakReadQps,
            avgWriteQps,
            dailyStorageGb,
            replicatedRetentionTb,
            recommendedCacheGb
        );
    }
}`,
        },
      ],
    },
  },

  'hld-tail-latency': {
    subtopicId: 'hld-tail-latency',
    readTime: '7 min read',
    diagramMode: 'interactive',
    diagramId: 'hld-tail-latency',
    diagramTitle: 'Tail Latency Fan-Out Amplification Simulator',
    diagramCaption:
      'Drag the fan-out slider to see how even a 1% slow backend call (P99) explodes into a massive probability that an end user experiences a slow page load.',
    secondaryDiagram: {
      diagramMode: 'visual',
      diagramId: 'hld-tail-latency-numbers',
      diagramTitle: 'Latency Numbers Every System Engineer Should Know',
      diagramCaption:
        'Orders-of-magnitude comparison from L1 CPU cache to cross-continent network round-trips—showing why avoiding unnecessary network hops and disk seeks matters most.',
    },
    summary:
      'Average latency hides user pain. If 99% of requests finish in 20ms and 1% take 4 seconds, the average looks fine (~60ms), yet 1 in 100 users suffers a terrible freeze. Tail latency (P95, P99, P99.9) measures the slowest edge of the distribution—which dominates user experience in distributed fan-out architectures.',
    mentalModel: {
      title: 'The Slowest Person in a Group Dinner',
      analogy:
        'If you dine alone, there is only a 1% chance your dish is delayed. If you dine with 50 colleagues (a 50-service fan-out) and nobody leaves until the last plate arrives, the probability that at least one dish is delayed jumps to 1 - 0.99^50 = 39.5%!',
      takeaway:
        'In parallel microservice fan-out, overall response time equals MAX(all child calls). Tail latency amplifies exponentially with fan-out depth.',
    },
    concepts: [
      {
        heading: 'Why Averages Lie (Mean vs. Percentiles)',
        body: 'P50 (median) tells you the typical experience; P95 and P99 expose garbage collection pauses, lock contention, cold cache misses, and noisy neighbors. Ironically, your highest-value power users (with the largest carts, playlists, or friend graphs) hit P99 most frequently.',
      },
      {
        heading: 'The Math of Tail Amplification',
        body: 'If a single backend has a 1% probability of exceeding 200ms (p = 0.01), and one API request fans out to N independent backends, the probability that the user sees > 200ms is 1 - (1 - p)^N. At N = 100, 63.4% of all user requests become slow!',
      },
      {
        heading: 'Mitigating Tail Latency at Scale',
        body: 'Proven defenses include Hedged Requests (send a backup read if the first takes > P95), aggressive timeouts with partial degradation, local/Redis caching to cut fan-out, connection pooling, and avoiding synchronized GC pauses.',
      },
    ],
    whenToUse: [
      'Defining realistic API SLOs, investigating slow microservice aggregators, and designing low-latency search, feed, or checkout systems.',
    ],
    tradeoffs: [
      'Hedged requests dramatically slash P99 latency at the cost of a small ~2–5% extra traffic load—dangerous during full-cluster overload unless throttled.',
      'Optimizing P99.99 often yields diminishing returns compared to fixing P95/P99 bottlenecks like unindexed queries or cold connections.',
    ],
    interviewChecklist: [
      'Never report only "average latency" in an interview—always specify P95 or P99 targets.',
      'Cite the fan-out formula 1 - (1 - p)^N and mention Hedged Requests (Google\'s "The Tail at Scale") as a senior-level mitigation.',
    ],
    javaSection: {
      title: 'Java Implementation: Percentile Tracker & Hedged Request Helper',
      description:
        'Computes exact P50/P95/P99 latency percentiles and implements a hedged read that fires a backup call if the primary replica lags past the P95 threshold.',
      files: [
        {
          filename: 'TailLatencyTools.java',
          caption: 'Percentile calculation plus a bounded Hedged Request pattern for cutting P99 read latency.',
          code: `import java.util.*;
import java.util.concurrent.*;
import java.util.function.Supplier;

public class TailLatencyTools {

    public static double percentile(List<Long> latenciesMs, double p) {
        if (latenciesMs.isEmpty()) return 0.0;
        List<Long> sorted = new ArrayList<>(latenciesMs);
        Collections.sort(sorted);
        int index = (int) Math.ceil((p / 100.0) * sorted.size()) - 1;
        return sorted.get(Math.max(0, Math.min(index, sorted.size() - 1)));
    }

    /**
     * Hedged Read: Sends primary call immediately; if it does not finish within
     * hedgeDelayMs (typically ~P95), fires a backup call to another replica and
     * returns whichever completes first.
     */
    public static <T> T hedgedRead(
        Supplier<T> primaryCall,
        Supplier<T> replicaCall,
        long hedgeDelayMs,
        long overallTimeoutMs
    ) throws Exception {
        try (ExecutorService ioPool = Executors.newVirtualThreadPerTaskExecutor();
             ScheduledExecutorService scheduler = Executors.newSingleThreadScheduledExecutor()) {

            CompletableFuture<T> winner = new CompletableFuture<>();
            CompletableFuture<T> primary = CompletableFuture.supplyAsync(primaryCall, ioPool);
            primary.whenComplete((res, err) -> {
                if (err == null) winner.complete(res);
            });

            ScheduledFuture<?> hedgeTask = scheduler.schedule(() -> {
                if (!winner.isDone()) {
                    CompletableFuture.supplyAsync(replicaCall, ioPool)
                        .whenComplete((res, err) -> {
                            if (err == null) winner.complete(res);
                        });
                }
            }, hedgeDelayMs, TimeUnit.MILLISECONDS);

            try {
                return winner.get(overallTimeoutMs, TimeUnit.MILLISECONDS);
            } finally {
                hedgeTask.cancel(false);
                primary.cancel(true);
            }
        }
    }
}`,
        },
      ],
    },
  },

  'hld-spof-bottlenecks': {
    subtopicId: 'hld-spof-bottlenecks',
    readTime: '6 min read',
    diagramMode: 'interactive',
    diagramId: 'hld-spof-bottlenecks',
    diagramTitle: 'SPOF Elimination & Bottleneck Audit Inspector',
    diagramCaption:
      'Click any vulnerable tier in the fragile architecture to harden it with active-passive failover, multi-AZ redundancy, and horizontal sharding—watching overall availability climb from 99% to 99.99%.',
    summary:
      'A Single Point of Failure (SPOF) is any component whose failure halts the entire system. A Bottleneck is the narrowest resource (CPU, DB write IOPS, network egress, lock contention) that caps total system throughput. System design is largely the discipline of systematically hunting and eliminating both.',
    mentalModel: {
      title: 'A Chain and a Funnel',
      analogy:
        'A SPOF is a single broken link in a chain—snap one link and the whole chain drops. A Bottleneck is the narrow neck of a funnel—widening the top mouth (adding 50 web servers) does nothing if all writes still squeeze through one single-threaded database lock.',
      takeaway:
        'Always inspect every arrow and every box in your architecture diagram and ask two questions: "What happens if this box dies right now?" and "What breaks first at 10x traffic?"',
    },
    concepts: [
      {
        heading: 'Eliminating SPOFs Layer by Layer',
        body: 'Harden every tier: use multi-region DNS/CDN at the edge, Active-Active or Active-Passive Load Balancers (VRRP/Keepalived), stateless auto-scaled app nodes across >= 2 Availability Zones, replicated databases with automated leader failover, and clustered message brokers.',
      },
      {
        heading: 'Serial Availability Math (Why SPOFs Destroy SLAs)',
        body: 'Components in series multiply availability: two independent 99% components in series yield 0.99 × 0.99 = 98.01%. Components in parallel multiply failure probability: two 99% replicas in parallel yield 1 - (0.01 × 0.01) = 99.99% availability!',
      },
      {
        heading: 'Spotting Hidden Bottlenecks',
        body: 'Common non-obvious bottlenecks include exhausted DB connection pools, single hot partition keys ("celebrity problem"), global synchronized locks, DNS TTL misconfigurations, and synchronous logging on request threads.',
      },
    ],
    deepDive: {
      title: 'Availability Math & Annual Downtime Reference',
      items: [
        {
          label: 'Two Nines (99%) — Single Unreplicated Node',
          detail: 'Acceptable only for internal dev tools; frequent visible outages.',
          metric: '3.65 days / year',
        },
        {
          label: 'Three Nines (99.9%) — Basic Redundancy',
          detail: 'Standard SaaS baseline with load-balanced app servers and DB backups.',
          metric: '8.76 hours / year',
        },
        {
          label: 'Four Nines (99.99%) — Multi-AZ Active Redundancy',
          detail: 'Zero-SPOF architecture with automated failover across availability zones.',
          metric: '52.6 mins / year',
        },
        {
          label: 'Five Nines (99.999%) — Multi-Region Active-Active',
          detail: 'Mission-critical payments, telecom, and global cloud control planes.',
          metric: '5.26 mins / year',
        },
      ],
    },
    whenToUse: [
      'During the final "Deep Dive & Hardening" phase of every architecture design review before shipping to production.',
    ],
    tradeoffs: [
      'Every extra "nine" of availability roughly doubles infrastructure and engineering complexity (multi-region replication, split-brain prevention, chaos drills).',
      'Adding redundancy without automated health checks and tested failover runbooks creates "paper redundancy" that still fails during a real incident.',
    ],
    interviewChecklist: [
      'Walk from left (DNS/LB) to right (DB/Queue) and explicitly verify zero SPOFs exist at any tier.',
      'Explain parallel vs. serial availability math to justify adding redundant nodes.',
    ],
    javaSection: {
      title: 'Java Implementation: Health-Checked Failover Router',
      description:
        'Automatically routes traffic away from unhealthy primary instances to standby/peer nodes without manual intervention.',
      files: [
        {
          filename: 'FailoverNodeRouter.java',
          caption: 'Eliminates single-node SPOF with active health checks and automatic failover routing.',
          code: `import java.util.List;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.function.Function;

public class FailoverNodeRouter<T> {

    public interface ServiceNode {
        String id();
        boolean isHealthy();
        String handle(String payload);
    }

    private final List<ServiceNode> nodes;
    private final AtomicInteger cursor = new AtomicInteger(0);

    public FailoverNodeRouter(List<ServiceNode> nodes) {
        if (nodes == null || nodes.size() < 2) {
            throw new IllegalArgumentException("Redundancy requires at least 2 nodes to avoid a SPOF");
        }
        this.nodes = List.copyOf(nodes);
    }

    public String routeWithFailover(String payload) {
        int total = nodes.size();
        int start = Math.abs(cursor.getAndIncrement() % total);

        for (int attempt = 0; attempt < total; attempt++) {
            ServiceNode candidate = nodes.get((start + attempt) % total);
            if (!candidate.isHealthy()) {
                continue;
            }
            try {
                return candidate.handle(payload);
            } catch (RuntimeException ignored) {
                // Fail over immediately to the next healthy replica
            }
        }
        throw new IllegalStateException("All " + total + " redundant nodes failed");
    }

    public static double parallelAvailability(double singleNodeAvailability, int replicas) {
        double failureProb = Math.pow(1.0 - singleNodeAvailability, replicas);
        return 1.0 - failureProb;
    }
}`,
        },
      ],
    },
  },
};
