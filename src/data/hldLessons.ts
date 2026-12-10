import { LessonContent } from '../types/lesson';

export const HLD_LESSONS: Record<string, LessonContent> = {
  'hld-monolith-microservices': {
    subtopicId: 'hld-monolith-microservices',
    readTime: '6 min read',
    diagramMode: 'interactive',
    diagramId: 'hld-monolith-microservices',
    diagramTitle: 'Deployment Boundary & Fault Isolation Explorer',
    diagramCaption:
      'Switch between Monolithic and Microservices topology, then simulate a Payments service crash to compare blast radius and scaling boundaries.',
    summary:
      'Architectural style determines how code is organized, deployed, scaled, and isolated when failures occur. A monolith packages all domain modules into a single deployable unit backed by one shared database, whereas microservices decompose the system into independently deployable services owning their own data.',
    mentalModel: {
      title: 'One Big Kitchen vs. a Food Court',
      analogy:
        'A monolith is one big kitchen: every chef shares the same space, fridge, and gas line, so a fire at the grill station stops the whole kitchen. Microservices are a food court: each stall has its own staff and fridge, so one stall closing does not stop the others—but putting together a combo meal across stalls now takes coordination.',
      takeaway:
        'Split into services only where independent scaling, deploys, and failure isolation are worth the new cost of coordinating over the network.',
    },
    simpleExplanation: {
      example:
        'Picture a food delivery app: customers order, restaurants cook, riders deliver, and someone has to take the payment. The question is how you package the backend code for all of that.',
      points: [
        {
          heading: 'What each one is',
          body: 'A monolith is one big app: orders, payments, menus, and riders live in one codebase, ship together, and share one database. Microservices are many small apps (Order, Payment, Rider), each deployed on its own with its own database.',
        },
        {
          heading: 'Scaling',
          body: 'At dinner rush only ordering is busy. With a monolith you must run more copies of the whole app. With microservices you add copies of just the Order service.',
        },
        {
          heading: 'Data',
          body: 'In a monolith, "save the order and charge the card" can be one database transaction: both happen or neither does. Microservices lose that, so you need patterns like Saga to keep services in sync.',
        },
        {
          heading: 'Failures',
          body: 'If payment code leaks memory in a monolith, the whole app goes down. With microservices only Payments goes down, and people can still browse menus.',
        },
        {
          heading: 'Where to start',
          body: 'Begin with a well-organized (modular) monolith. Split out a service later, when team size or traffic actually forces it.',
        },
      ],
      remember:
        'If your "microservices" still have to be deployed together, you have built a distributed monolith: the pain of both and the benefits of neither.',
    },
    concepts: [
      {
        heading: 'Deployment & Scaling Granularity',
        body: 'In a monolith, every module scales together: if Checkout traffic spikes 10x, you must replicate the entire application binary. Microservices allow independent horizontal scaling so CPU-heavy or high-QPS services scale without wasting resources on low-traffic modules.',
      },
      {
        heading: 'Data Ownership & Transactional Integrity',
        body: 'Monoliths benefit from straightforward local ACID transactions across tables within one database. Microservices enforce database-per-service ownership to prevent tight coupling, trading local joins for API composition, event propagation, and eventual consistency (Saga / Outbox patterns).',
      },
      {
        heading: 'The Modular Monolith Stepping Stone',
        body: 'Starting with microservices prematurely introduces distributed tracing, network latency, and DevOps overhead before domain boundaries are clear. Most high-performing teams start with a well-structured modular monolith and extract hot-path services only when team size or scaling bottlenecks demand it.',
      },
    ],
    comparison: {
      title: 'Monolith vs. Microservices Trade-Off Matrix',
      leftHeader: 'Monolithic Architecture',
      rightHeader: 'Microservices Architecture',
      rows: [
        {
          dimension: 'Deployment Unit',
          left: 'Single artifact (JAR / container) deployed all at once',
          right: 'Independent CI/CD pipelines per bounded service',
        },
        {
          dimension: 'Inter-Module Calls',
          left: 'In-process method calls (nanoseconds, compile-time safe)',
          right: 'Network calls over HTTP/gRPC or message brokers (milliseconds)',
        },
        {
          dimension: 'Fault Isolation',
          left: 'Memory leak or OOM in one module can crash the entire process',
          right: 'Failures stay contained behind circuit breakers and bulkheads',
        },
        {
          dimension: 'Data Consistency',
          left: 'Single relational database with native ACID transactions',
          right: 'Database per service; eventual consistency via Sagas & events',
        },
      ],
    },
    whenToUse: [
      'Choose a Modular Monolith for early-stage products, small engineering teams (< 15 devs), and domains whose boundaries are still evolving.',
      'Choose Microservices when independent teams need autonomous release cycles, polyglot runtimes, or drastically different scaling profiles per workload.',
    ],
    tradeoffs: [
      'Microservices replace simple in-memory function calls with partial network failures, retries, serialization overhead, and distributed debugging.',
      'Poorly drawn microservice boundaries create a "distributed monolith" where services must still be deployed in lockstep—the worst of both worlds.',
    ],
    interviewChecklist: [
      'Default to a modular monolith and name the concrete trigger for extracting a service (deploy contention between teams, or one module with a very different scaling profile).',
      'State that each microservice owns its database, and explain how data stays consistent without cross-service ACID transactions (Saga, Outbox, events).',
      'Call out the distributed monolith smell: services that must be released together or that share one database.',
      'Mention what every remote call now needs—timeouts, retries with backoff, and a fallback—as shown in the Java example above.',
    ],
    javaSection: {
      title: 'Java Implementation: Service Boundary & Fault-Isolated Client',
      description:
        'Contrast an in-process monolithic orchestrator with an explicit microservice boundary using timeouts and graceful fallback.',
      files: [
        {
          filename: 'OrderServiceBoundary.java',
          caption: 'Microservice orchestrator isolating remote PaymentService calls with timeout and fallback.',
          code: `import java.time.Duration;
import java.util.concurrent.*;

public class OrderServiceBoundary {

    public record OrderRequest(String orderId, String userId, double amount) {}
    public record OrderResult(String orderId, String status, String message) {}

    public interface PaymentClient {
        boolean charge(String orderId, double amount);
    }

    private final PaymentClient paymentClient;
    private final ExecutorService ioPool;
    private final Duration timeout;

    public OrderServiceBoundary(PaymentClient paymentClient, Duration timeout) {
        this.paymentClient = paymentClient;
        this.ioPool = Executors.newVirtualThreadPerTaskExecutor();
        this.timeout = timeout;
    }

    public OrderResult placeOrder(OrderRequest request) {
        CompletableFuture<Boolean> chargeFuture = CompletableFuture.supplyAsync(
            () -> paymentClient.charge(request.orderId(), request.amount()),
            ioPool
        );

        try {
            boolean paid = chargeFuture.get(timeout.toMillis(), TimeUnit.MILLISECONDS);
            if (paid) {
                return new OrderResult(request.orderId(), "CONFIRMED", "Payment captured");
            }
            return new OrderResult(request.orderId(), "DECLINED", "Payment rejected");
        } catch (TimeoutException e) {
            chargeFuture.cancel(true);
            // Isolate downstream failure: queue for async reconciliation instead of crashing checkout
            return new OrderResult(
                request.orderId(),
                "PENDING_PAYMENT",
                "Payment service slow; order queued for retry"
            );
        } catch (Exception e) {
            return new OrderResult(
                request.orderId(),
                "FAILED",
                "Downstream payment unavailable: " + e.getMessage()
            );
        }
    }
}`,
        },
      ],
    },
  },

  'hld-distributed-systems-arch': {
    subtopicId: 'hld-distributed-systems-arch',
    readTime: '7 min read',
    diagramMode: 'interactive',
    diagramId: 'hld-distributed-systems-arch',
    diagramTitle: 'Cluster Health, Replication & Quorum Simulator',
    diagramCaption:
      'Click any replica node to toggle it offline and observe how the coordinator maintains quorum (W = 2 of 3) or rejects writes when quorum is lost.',
    summary:
      'A distributed system is a collection of independent networked machines that coordinate via message passing to appear to end users as a single coherent system. Designing them requires embracing partial failures, unbounded network delays, and clock skew as normal operating conditions.',
    mentalModel: {
      title: 'A Group Project Over Chat',
      analogy:
        'You message a teammate and get no reply. They might be asleep, their phone might be dead, or they may have finished the task and the reply is stuck in transit—you cannot tell which. So you plan for all three: keep copies of the work with several teammates, and treat a decision as final once a majority has agreed.',
      takeaway:
        'Treat a timeout as "unknown", not "failed", and use replication with majority quorums so the system keeps working while some nodes are slow or gone.',
    },
    simpleExplanation: {
      example:
        'Once the food delivery app runs on many machines, those machines have to work together over a network and still look like one app to the user.',
      points: [
        {
          heading: 'A timeout is a mystery',
          body: 'If another machine does not answer, it might be down, the message might be lost, or the work might be done and only the reply is late. You cannot tell which.',
        },
        {
          heading: 'Keep copies',
          body: 'Store the same data on several machines (say 3), so losing one machine does not lose any data.',
        },
        {
          heading: 'Majority wins (quorum)',
          body: 'With 3 copies, a write counts once 2 machines confirm it, and a read asks 2 machines. Since 2 + 2 is more than 3, at least one machine you read from has the latest write. That is the rule R + W > N.',
        },
        {
          heading: 'Heartbeats',
          body: 'Machines keep pinging each other to say "I am alive". Miss a few pings and you are marked down—but a machine that is only paused for a moment can be wrongly marked dead.',
        },
      ],
      remember:
        'If the network splits, you have to choose: refuse writes to stay correct, or accept writes and risk the copies disagreeing.',
    },
    concepts: [
      {
        heading: 'Partial Failures & Non-Determinism',
        body: 'On a single machine, a process either works or crashes completely. Across a network, a timeout is ambiguous: the remote node might be dead, the request might have been dropped, or the node may have committed the write before its response got delayed.',
      },
      {
        heading: 'Replication, Quorums & Fault Tolerance',
        body: 'To survive machine crashes without data loss, distributed stores replicate state across N nodes (often across availability zones). Requiring a majority quorum (W > N/2 and R + W > N) guarantees readers see at least one node holding the latest acknowledged write.',
      },
      {
        heading: 'Failure Detection via Heartbeats',
        body: 'Nodes exchange periodic heartbeats or gossip pings. If a node misses consecutive heartbeat intervals, the cluster marks it suspect or unreachable and reroutes traffic or triggers leader election—while guarding against false positives caused by GC pauses or transient packet loss.',
      },
    ],
    whenToUse: [
      'When data volume, throughput (QPS), or storage exceeds the vertical capacity of a single machine.',
      'When high availability (99.99%+) requires surviving rack, datacenter, or regional outages with zero single points of failure.',
    ],
    tradeoffs: [
      'Network partitions force hard choices between strong consistency (rejecting writes on minority sides) and high availability (accepting potentially divergent writes).',
      'Operational complexity rises sharply: consensus protocols, idempotent retries, clock skew, and distributed debugging become first-class concerns.',
    ],
    interviewChecklist: [
      'Explain why a timeout is ambiguous, and why that makes retries unsafe unless the operation is idempotent.',
      'Walk through R + W > N with numbers: N = 3, W = 2, R = 2 means every read overlaps at least one replica holding the latest write.',
      'Describe how failures are detected (heartbeats, gossip) and how you avoid false alarms from GC pauses or brief packet loss.',
      'Connect to CAP: during a network partition, say whether your system rejects writes (consistency) or accepts them (availability).',
    ],
    javaSection: {
      title: 'Java Implementation: Quorum Write Coordinator',
      description:
        'A lightweight coordinator demonstrating parallel replicated writes across cluster nodes with a strict majority quorum threshold.',
      files: [
        {
          filename: 'QuorumWriteCoordinator.java',
          caption: 'Writes to N replicas concurrently and succeeds once W acknowledgements arrive within the SLA.',
          code: `import java.util.List;
import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicInteger;

public class QuorumWriteCoordinator {

    public interface ReplicaNode {
        String id();
        boolean write(String key, String value);
    }

    private final List<ReplicaNode> replicas;
    private final int writeQuorum;
    private final ExecutorService executor = Executors.newVirtualThreadPerTaskExecutor();

    public QuorumWriteCoordinator(List<ReplicaNode> replicas, int writeQuorum) {
        if (writeQuorum > replicas.size() || writeQuorum <= 0) {
            throw new IllegalArgumentException("Invalid write quorum W=" + writeQuorum);
        }
        this.replicas = List.copyOf(replicas);
        this.writeQuorum = writeQuorum;
    }

    public boolean replicate(String key, String value, long timeoutMs) throws InterruptedException {
        CountDownLatch quorumLatch = new CountDownLatch(writeQuorum);
        AtomicInteger acks = new AtomicInteger(0);

        for (ReplicaNode node : replicas) {
            executor.submit(() -> {
                try {
                    if (node.write(key, value)) {
                        acks.incrementAndGet();
                        quorumLatch.countDown();
                    }
                } catch (RuntimeException ignored) {
                    // Partial node failure: other healthy replicas can still satisfy quorum
                }
            });
        }

        boolean reached = quorumLatch.await(timeoutMs, TimeUnit.MILLISECONDS);
        return reached && acks.get() >= writeQuorum;
    }
}`,
        },
      ],
    },
  },

  'hld-client-server': {
    subtopicId: 'hld-client-server',
    readTime: '5 min read',
    diagramMode: 'interactive',
    diagramId: 'hld-client-server',
    diagramTitle: 'End-to-End Request-Response Lifecycle',
    diagramCaption:
      'Step through each network phase from browser URL entry to rendered response to see how clients and servers decouple presentation from state.',
    summary:
      'Client-Server architecture partitions an application into two distinct roles: clients that initiate requests and render user interfaces, and servers that listen for incoming connections, enforce business logic, and manage persistent state.',
    mentalModel: {
      title: 'The Bank Customer and the Teller',
      analogy:
        'You (the client) fill in a request slip and hand it to a teller (the server). The teller checks your ID, applies the rules of the bank, and updates the ledger—you never walk into the vault yourself. Because your account lives in the shared records of the bank and not in one teller\'s memory, any free teller can serve you next time.',
      takeaway:
        'Clients ask and display; servers decide and store. Keeping servers stateless lets any instance handle any request, which is what makes them easy to scale.',
    },
    simpleExplanation: {
      example:
        'In the food delivery app, the app on your phone is the client and the company backend is the server.',
      points: [
        {
          heading: 'Who does what',
          body: 'The client shows screens and takes your input. The server is the source of truth: login, permissions, prices, and the database.',
        },
        {
          heading: 'Never trust the client',
          body: 'Apps and browsers can be tampered with, so the server checks everything again, even if the app already checked it.',
        },
        {
          heading: 'Thin vs. thick clients',
          body: 'A thin client gets a ready-made page from the server and just shows it. A thick client (a React or mobile app) does most of the work itself and only fetches data as JSON.',
        },
        {
          heading: 'Servers that forget you',
          body: 'The server does not remember you between requests; your login travels in a token or sits in a shared store like Redis. That way any server copy can handle your next request, which makes scaling easy.',
        },
      ],
      remember:
        'One server can become the bottleneck, so real systems run many copies behind a load balancer.',
    },
    concepts: [
      {
        heading: 'Clear Separation of Concerns',
        body: 'Clients (web browsers, mobile apps, CLI tools) focus on UX, input validation, and local caching. Servers act as the single source of truth for authentication, authorization, business invariants, and durable storage.',
      },
      {
        heading: 'Thin vs. Thick Clients',
        body: 'Thin clients offload almost all computation and rendering to the server (e.g., server-rendered HTML), minimizing device requirements. Thick clients (SPAs, mobile apps) execute rich state management locally and exchange compact JSON or Protobuf payloads over APIs.',
      },
      {
        heading: 'Stateless Request-Response Protocol',
        body: 'Modern HTTP servers stay stateless between requests by externalizing session data to JWTs or shared stores like Redis. This allows any server instance behind a load balancer to handle any client request seamlessly.',
      },
    ],
    whenToUse: [
      'Virtually all web applications, SaaS platforms, banking systems, and mobile backends requiring centralized authority, security, and shared data.',
      'Whenever multiple client form factors (Web, iOS, Android, third-party integrations) consume the same core business domain.',
    ],
    tradeoffs: [
      'The server tier becomes a potential bottleneck and single point of failure unless paired with load balancers, horizontal scaling, and caching.',
      'Every user action that requires server state incurs network round-trip latency compared to purely local-first or peer-to-peer workflows.',
    ],
    interviewChecklist: [
      'Never trust the client: re-validate input and check authorization on the server even if the UI already did.',
      'Say where session state lives (JWT or a shared store like Redis) and why that keeps servers stateless behind a load balancer.',
      'Show how you remove the server as a single point of failure: multiple instances, a load balancer, and caching.',
      'Choose thin vs. thick clients deliberately: server-rendered pages for simple devices and SEO, SPAs or mobile apps for rich interactive UX.',
    ],
    javaSection: {
      title: 'Java Implementation: Minimal Stateless HTTP Server & Client',
      description:
        'Using the built-in JDK HTTP server and client APIs to demonstrate a clean request-response contract with explicit status codes.',
      files: [
        {
          filename: 'StatelessApiServer.java',
          caption: 'Lightweight JDK HttpServer serving a stateless JSON endpoint backed by a thread pool.',
          code: `import com.sun.net.httpserver.HttpServer;
import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.Executors;

public class StatelessApiServer {

    public static void main(String[] args) throws IOException {
        HttpServer server = HttpServer.create(new InetSocketAddress(8080), 0);

        server.createContext("/api/v1/health", exchange -> {
            if (!"GET".equalsIgnoreCase(exchange.getRequestMethod())) {
                exchange.sendResponseHeaders(405, -1);
                exchange.close();
                return;
            }

            byte[] body = "{\\"status\\":\\"UP\\",\\"service\\":\\"catalog\\"}"
                .getBytes(StandardCharsets.UTF_8);

            exchange.getResponseHeaders().set("Content-Type", "application/json");
            exchange.sendResponseHeaders(200, body.length);
            try (OutputStream os = exchange.getResponseBody()) {
                os.write(body);
            }
        });

        server.setExecutor(Executors.newVirtualThreadPerTaskExecutor());
        server.start();
    }
}`,
        },
        {
          filename: 'ApiClientExample.java',
          caption: 'Typed Java 17+ HttpClient sending a request with explicit connection and request timeouts.',
          code: `import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;

public class ApiClientExample {

    private final HttpClient httpClient = HttpClient.newBuilder()
        .connectTimeout(Duration.ofSeconds(3))
        .build();

    public String fetchHealth(String baseUrl) throws Exception {
        HttpRequest request = HttpRequest.newBuilder()
            .uri(URI.create(baseUrl + "/api/v1/health"))
            .timeout(Duration.ofSeconds(2))
            .header("Accept", "application/json")
            .GET()
            .build();

        HttpResponse<String> response = httpClient.send(
            request,
            HttpResponse.BodyHandlers.ofString()
        );

        if (response.statusCode() != 200) {
            throw new IllegalStateException("Server returned HTTP " + response.statusCode());
        }
        return response.body();
    }
}`,
        },
      ],
    },
  },

  'hld-soa': {
    subtopicId: 'hld-soa',
    readTime: '6 min read',
    diagramMode: 'visual',
    diagramId: 'hld-soa',
    diagramTitle: 'Enterprise Service-Oriented Architecture (SOA) Schematic',
    diagramCaption:
      'Coarse-grained enterprise services communicate through a centralized Enterprise Service Bus (ESB) that handles protocol mediation, transformation, and service lookup.',
    summary:
      'Service-Oriented Architecture (SOA) structures enterprise software as coarse-grained, reusable business services exposed via standardized contracts and typically orchestrated through a centralized Enterprise Service Bus (ESB).',
    mentalModel: {
      title: 'The Office Switchboard Operator',
      analogy:
        'In an old office, every call goes through a central switchboard operator who finds the right extension, translates between departments, and checks who is allowed to call whom. That makes it easy to connect many departments—but when the operator is busy or out sick, nobody can reach anyone.',
      takeaway:
        'SOA puts integration logic in a central bus (smart pipe); microservices move it into the services themselves (smart endpoints, dumb pipes).',
    },
    simpleExplanation: {
      example:
        'SOA is the older (2000s) enterprise way of splitting software into services, from before microservices became popular. Think of a big bank or airline connecting decades of systems.',
      points: [
        {
          heading: 'A few big shared services',
          body: 'Instead of many small services, SOA has a few big ones (Customer, Billing) that the whole company reuses.',
        },
        {
          heading: 'One central hub',
          body: 'Services talk through an Enterprise Service Bus (ESB) that routes messages, converts formats like XML to JSON, and checks security.',
        },
        {
          heading: 'Smart pipe vs. smart endpoints',
          body: 'In SOA the bus is the smart part. Microservices flip it: the services hold the logic, and the connection between them is plain HTTP or Kafka.',
        },
        {
          heading: 'Shared database',
          body: 'SOA services often share one database, so one team changing a table can break another team.',
        },
      ],
      remember:
        'The ESB can become a bottleneck—technically, because everything flows through it, and for people, because every change has to go through the bus team.',
    },
    concepts: [
      {
        heading: 'Centralized Enterprise Service Bus (ESB)',
        body: 'Unlike microservices ("smart endpoints, dumb pipes"), classic SOA relies on a "smart pipe": the ESB handles message routing, protocol translation (SOAP/XML, JMS, REST), schema transformation, and security policy enforcement in one central layer.',
      },
      {
        heading: 'Service Contracts & Enterprise Reuse',
        body: 'SOA emphasizes maximum reuse across departments. A single Customer or Billing service exposes a formal contract (historically WSDL/XSD or OpenAPI) registered in a central Service Registry so legacy mainframes and modern portals can interoperate.',
      },
      {
        heading: 'SOA vs. Microservices',
        body: 'Both decompose functionality into services, but SOA services are broader in scope, often share an enterprise database, and coordinate centrally via an ESB. Microservices favor smaller bounded contexts, decentralized governance, and isolated data stores.',
      },
    ],
    comparison: {
      title: 'SOA vs. Microservices Architectural Philosophy',
      leftHeader: 'Service-Oriented Architecture (SOA)',
      rightHeader: 'Microservices Architecture',
      rows: [
        {
          dimension: 'Communication Fabric',
          left: 'Centralized Enterprise Service Bus (ESB) with routing logic',
          right: 'Lightweight dumb pipes (HTTP/gRPC, Kafka) + smart endpoints',
        },
        {
          dimension: 'Data Storage',
          left: 'Often shares centralized enterprise relational databases',
          right: 'Strict database-per-service ownership',
        },
        {
          dimension: 'Primary Goal',
          left: 'Enterprise-wide reuse and legacy system integration',
          right: 'Team autonomy, rapid independent releases, elastic scale',
        },
      ],
    },
    whenToUse: [
      'Large enterprises integrating heterogeneous legacy platforms (ERP, CRM, banking mainframes) that speak incompatible protocols.',
      'Environments where centralized governance, schema mediation, and strict enterprise-wide audit policies outweigh release velocity.',
    ],
    tradeoffs: [
      'The ESB frequently becomes a single point of failure, performance bottleneck, and organizational chokepoint when every change requires bus team approval.',
      'Shared databases across SOA services introduce hidden coupling during schema upgrades.',
    ],
    interviewChecklist: [
      'Define the ESB in one line: a central layer that routes messages, translates protocols and formats, and enforces security between services.',
      'Contrast smart pipes (SOA) with smart endpoints and dumb pipes (microservices).',
      'Point out that the ESB can become both a single point of failure and an organizational bottleneck.',
      'Know when SOA still fits: large enterprises integrating legacy systems (mainframes, ERP, CRM) that speak different protocols.',
    ],
    javaSection: {
      title: 'Java Implementation: Service Registry & ESB Router',
      description:
        'A simplified Java model of an SOA Service Bus mediating between a service registry, protocol adapter, and coarse-grained enterprise services.',
      files: [
        {
          filename: 'EnterpriseServiceBus.java',
          caption: 'Central bus routing normalized service envelopes by logical service name.',
          code: `import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

public class EnterpriseServiceBus {

    public record ServiceEnvelope(String serviceName, String operation, String payload) {}
    public record ServiceResponse(int code, String payload) {}

    @FunctionalInterface
    public interface EnterpriseService {
        ServiceResponse invoke(String operation, String payload);
    }

    private final Map<String, EnterpriseService> registry = new ConcurrentHashMap<>();

    public void register(String serviceName, EnterpriseService service) {
        registry.put(serviceName, service);
    }

    public ServiceResponse route(ServiceEnvelope envelope) {
        EnterpriseService target = registry.get(envelope.serviceName());
        if (target == null) {
            return new ServiceResponse(404, "Service not registered: " + envelope.serviceName());
        }
        // Central ESB point for logging, XML/JSON transformation, and auth policy checks
        String normalizedPayload = envelope.payload().trim();
        return target.invoke(envelope.operation(), normalizedPayload);
    }
}`,
        },
      ],
    },
  },

  'hld-event-driven': {
    subtopicId: 'hld-event-driven',
    readTime: '7 min read',
    diagramMode: 'interactive',
    diagramId: 'hld-event-driven',
    diagramTitle: 'Asynchronous Event Fan-Out & Consumer Buffering',
    diagramCaption:
      'Emit an OrderPlaced event to watch parallel fan-out across decoupled consumers. Pause a consumer to observe how the broker buffers unprocessed events.',
    summary:
      'Event-Driven Architecture (EDA) decouples producers from consumers by communicating state changes as immutable domain events through an intermediary broker. Producers publish facts about what happened without knowing which downstream services will react.',
    mentalModel: {
      title: 'Posting in the Group Chat',
      analogy:
        'Instead of phoning four friends one by one to share news, you post it once in a group chat and get on with your day. Each friend reads and reacts when they are free, and if someone is offline, the message waits for them. You do not need to know who is in the group or what they will do with the news.',
      takeaway:
        'Producers publish facts about what happened; consumers react independently. You gain decoupling and buffering, and you take on duplicates, ordering, and eventual consistency.',
    },
    simpleExplanation: {
      example:
        'You place an order in the food delivery app. Instead of the Order service calling the kitchen, SMS, and analytics services one by one, it announces "OrderPlaced" and moves on.',
      points: [
        {
          heading: 'Announce, do not call',
          body: 'The Order service publishes the event to a broker (Kafka, RabbitMQ). The restaurant, notification, and analytics services each pick it up and react on their own.',
        },
        {
          heading: 'Nobody waits',
          body: 'If the SMS service is down for five minutes, orders still work. The broker holds the event and SMS catches up later. Traffic spikes wait in the queue instead of crushing the database.',
        },
        {
          heading: 'Duplicates happen',
          body: 'The broker may deliver the same event twice. Consumers remember which event IDs they already handled, so doing it twice has the same effect as doing it once (idempotency).',
        },
        {
          heading: 'Keep each order in order',
          body: 'Send all events for one order to the same partition, so "placed, paid, delivered" never arrive scrambled.',
        },
      ],
      remember:
        'Things become eventually consistent—the SMS may arrive a few seconds after the order is confirmed—and debugging needs correlation IDs to follow one order across services.',
    },
    concepts: [
      {
        heading: 'Temporal & Spatial Decoupling',
        body: 'In synchronous RPC, both caller and callee must be online simultaneously. With an event broker (Kafka, RabbitMQ, SNS/SQS), a producer emits an event and moves on immediately—even if a downstream consumer is temporarily offline or experiencing a traffic spike.',
      },
      {
        heading: 'Event Notification vs. Event-Carried State Transfer',
        body: 'Thin notification events carry only an ID (forcing consumers to query back for details). Event-Carried State Transfer embeds the relevant snapshot directly in the payload so consumers can update local read models without synchronous callbacks.',
      },
      {
        heading: 'Idempotency & Ordering Guarantees',
        body: 'Most brokers guarantee at-least-once delivery, meaning consumers will occasionally receive duplicate events. Designing idempotent consumers (keyed by eventId) and partitioning by aggregate key (e.g., orderId) ensures accurate state transitions.',
      },
    ],
    whenToUse: [
      'Multi-step workflows where one action triggers several independent side effects (e.g., OrderPlaced -> Reserve Inventory, Send Email, Update Analytics).',
      'Spiky workloads requiring load leveling so sudden traffic bursts buffer safely in durable queues instead of overwhelming databases.',
    ],
    tradeoffs: [
      'Debugging end-to-end flows is harder than linear stack traces; correlation IDs and distributed tracing are mandatory.',
      'Systems become eventually consistent, requiring careful UI/UX handling and dead-letter queues (DLQs) for poison-pill events.',
    ],
    interviewChecklist: [
      'Name events as past-tense facts (OrderPlaced, PaymentCaptured), not commands (SendEmail).',
      'Make every consumer idempotent: at-least-once delivery means the same event can arrive twice.',
      'Partition by a key such as orderId so events for the same entity are processed in order.',
      'Plan for failure: retries with backoff, a dead-letter queue for poison messages, and correlation IDs for tracing.',
    ],
    javaSection: {
      title: 'Java Implementation: Async Event Bus with Idempotent Consumer',
      description:
        'Demonstrates immutable domain events, asynchronous topic fan-out, and duplicate event protection on the consumer side.',
      files: [
        {
          filename: 'DomainEventBroker.java',
          caption: 'In-memory async event broker supporting multiple independent subscriber groups per topic.',
          code: `import java.time.Instant;
import java.util.*;
import java.util.concurrent.*;
import java.util.function.Consumer;

public class DomainEventBroker {

    public record OrderPlacedEvent(
        String eventId,
        String orderId,
        double totalAmount,
        Instant occurredAt
    ) {}

    private final Map<String, List<Consumer<OrderPlacedEvent>>> subscribers = new ConcurrentHashMap<>();
    private final ExecutorService dispatchPool = Executors.newVirtualThreadPerTaskExecutor();

    public void subscribe(String topic, Consumer<OrderPlacedEvent> handler) {
        subscribers.computeIfAbsent(topic, k -> new CopyOnWriteArrayList<>()).add(handler);
    }

    public void publish(String topic, OrderPlacedEvent event) {
        List<Consumer<OrderPlacedEvent>> handlers = subscribers.getOrDefault(topic, List.of());
        for (Consumer<OrderPlacedEvent> handler : handlers) {
            // Each consumer executes independently so a slow subscriber never blocks the producer
            dispatchPool.submit(() -> handler.accept(event));
        }
    }
}`,
        },
        {
          filename: 'IdempotentInventoryConsumer.java',
          caption: 'Consumer tracking processed event IDs to stay safe under at-least-once delivery.',
          code: `import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

public class IdempotentInventoryConsumer {

    private final Set<String> processedEventIds = ConcurrentHashMap.newKeySet();

    public void onOrderPlaced(DomainEventBroker.OrderPlacedEvent event) {
        if (!processedEventIds.add(event.eventId())) {
            // Duplicate redelivery detected: safely ignore without double-reserving stock
            return;
        }
        try {
            reserveStock(event.orderId());
        } catch (RuntimeException e) {
            // Work failed: forget this eventId so the broker's redelivery is processed, not skipped
            processedEventIds.remove(event.eventId());
            throw e;
        }
    }

    private void reserveStock(String orderId) {
        // Persist stock reservation atomically with processedEventId in production
        System.out.println("Reserved inventory for order: " + orderId);
    }
}`,
        },
      ],
    },
  },
};
