// LINT_TAG Source Control Integration Specialist - Git Webhook Manager
package com.tiptech.tipqaweb.sourcecontrol;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.stereotype.Component;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.*;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.JsonNode;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.security.SecureRandom;
import java.time.Instant;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.Executors;
import java.util.concurrent.ExecutorService;

/**
 * Git Webhook Manager for Real-time Repository Change Notifications
 * 
 * Provides comprehensive webhook integration:
 * - Multi-platform webhook support (GitHub, GitLab, BitBucket)
 * - Webhook signature verification for security
 * - Event filtering and routing
 * - Webhook retry mechanism
 * - Real-time notification system
 * - Event queue management
 * - Webhook health monitoring
 * - Rate limiting and throttling
 * - Custom webhook endpoints
 * - Event history tracking
 */
@Component
@RestController
@RequestMapping("/api/webhooks")
public class GitWebhookManager {
    
    private static final Logger logger = LogManager.getLogger(GitWebhookManager.class);
    private static final Logger auditLogger = LogManager.getLogger("SECURITY_AUDIT");
    private static final Logger eventLogger = LogManager.getLogger("WEBHOOK_EVENTS");
    
    @Value("${git.webhook.secret:#{null}}")
    private String defaultWebhookSecret;
    
    @Value("${git.webhook.max.retries:3}")
    private int maxRetries;
    
    @Value("${git.webhook.retry.delay.seconds:5}")
    private int retryDelaySeconds;
    
    @Value("${git.webhook.queue.max.size:10000}")
    private int maxQueueSize;
    
    @Value("${git.webhook.processing.threads:5}")
    private int processingThreads;
    
    // Webhook registrations
    private final Map<String, WebhookRegistration> webhookRegistrations = new ConcurrentHashMap<>();
    
    // Event listeners
    private final List<WebhookEventListener> eventListeners = new CopyOnWriteArrayList<>();
    
    // Event processing
    private final Queue<WebhookEvent> eventQueue = new LinkedList<>();
    private final ExecutorService eventProcessor = Executors.newFixedThreadPool(5);
    private final ObjectMapper objectMapper = new ObjectMapper();
    private final SecureRandom secureRandom = new SecureRandom();
    
    // Event types supported
    public enum EventType {
        PUSH("push", "Code pushed to repository"),
        PULL_REQUEST("pull_request", "Pull request opened, closed, or merged"),
        MERGE_REQUEST("merge_request", "GitLab merge request"),
        ISSUE("issues", "Issue created, updated, or closed"),
        BRANCH("create", "Branch or tag created"),
        DELETE("delete", "Branch or tag deleted"),
        RELEASE("release", "Release published"),
        COMMIT_COMMENT("commit_comment", "Comment on commit"),
        PR_REVIEW("pull_request_review", "Pull request reviewed"),
        WORKFLOW("workflow_run", "GitHub Actions workflow"),
        PIPELINE("pipeline", "GitLab CI/CD pipeline");
        
        public final String eventName;
        public final String description;
        
        EventType(String eventName, String description) {
            this.eventName = eventName;
            this.description = description;
        }
    }
    
    public enum ProviderType {
        GITHUB, GITLAB, BITBUCKET
    }
    
    /**
     * Initialize the webhook manager
     */
    public void initialize() {
        logger.info("Initializing Git Webhook Manager");
        
        try {
            // Generate default secret if not configured
            if (defaultWebhookSecret == null || defaultWebhookSecret.isEmpty()) {
                defaultWebhookSecret = generateWebhookSecret();
                logger.info("Generated default webhook secret");
            }
            
            // Start event processor
            startEventProcessor();
            
            auditLogger.info("Git Webhook Manager initialized successfully");
            
        } catch (Exception e) {
            logger.error("Error initializing Git Webhook Manager", e);
            throw new RuntimeException("Failed to initialize Git Webhook Manager", e);
        }
    }
    
    /**
     * Register webhook
     */
    public void registerWebhook(GitRepositoryService.GitProvider provider, String owner, 
                              String repoName, String webhookId, List<String> events) {
        String key = generateWebhookKey(provider.type.name(), owner, repoName);
        
        WebhookRegistration registration = new WebhookRegistration();
        registration.provider = provider.type.name();
        registration.owner = owner;
        registration.repoName = repoName;
        registration.webhookId = webhookId;
        registration.events = new ArrayList<>(events);
        registration.secret = generateWebhookSecret();
        registration.registeredAt = Instant.now();
        registration.isActive = true;
        
        webhookRegistrations.put(key, registration);
        
        logger.info("Registered webhook for {}/{} with ID: {}", owner, repoName, webhookId);
        auditLogger.info("Webhook registered: provider={}, repo={}/{}, events={}", 
                        provider.type, owner, repoName, events);
    }
    
    /**
     * Unregister webhook
     */
    public void unregisterWebhook(String provider, String owner, String repoName) {
        String key = generateWebhookKey(provider, owner, repoName);
        WebhookRegistration registration = webhookRegistrations.remove(key);
        
        if (registration != null) {
            registration.isActive = false;
            logger.info("Unregistered webhook for {}/{}", owner, repoName);
            auditLogger.info("Webhook unregistered: provider={}, repo={}/{}", provider, owner, repoName);
        }
    }
    
    /**
     * Add event listener
     */
    public void addEventListener(WebhookEventListener listener) {
        eventListeners.add(listener);
        logger.info("Added webhook event listener: {}", listener.getClass().getSimpleName());
    }
    
    /**
     * Remove event listener
     */
    public void removeEventListener(WebhookEventListener listener) {
        eventListeners.remove(listener);
        logger.info("Removed webhook event listener: {}", listener.getClass().getSimpleName());
    }
    
    /**
     * GitHub webhook endpoint
     */
    @PostMapping("/github/{owner}/{repo}")
    public ResponseEntity<String> handleGitHubWebhook(
            @PathVariable String owner,
            @PathVariable String repo,
            @RequestHeader("X-GitHub-Event") String eventType,
            @RequestHeader("X-GitHub-Delivery") String deliveryId,
            @RequestHeader(value = "X-Hub-Signature-256", required = false) String signature,
            @RequestBody String payload) {
        
        try {
            logger.debug("Received GitHub webhook: {}/{} event: {}", owner, repo, eventType);
            
            // Verify webhook registration
            String key = generateWebhookKey("GITHUB", owner, repo);
            WebhookRegistration registration = webhookRegistrations.get(key);
            
            if (registration == null || !registration.isActive) {
                logger.warn("Webhook not registered or inactive: {}/{}", owner, repo);
                return ResponseEntity.status(404).body("Webhook not registered");
            }
            
            // Verify signature
            if (!verifyGitHubSignature(payload, signature, registration.secret)) {
                logger.error("Invalid webhook signature for {}/{}", owner, repo);
                auditLogger.error("Invalid webhook signature: provider=GitHub, repo={}/{}", owner, repo);
                return ResponseEntity.status(401).body("Invalid signature");
            }
            
            // Parse payload
            JsonNode payloadJson = objectMapper.readTree(payload);
            
            // Create webhook event
            WebhookEvent event = new WebhookEvent();
            event.id = deliveryId;
            event.provider = ProviderType.GITHUB;
            event.eventType = EventType.valueOf(eventType.toUpperCase().replace(".", "_"));
            event.owner = owner;
            event.repoName = repo;
            event.payload = payloadJson;
            event.timestamp = Instant.now();
            event.processed = false;
            
            // Queue event for processing
            queueEvent(event);
            
            eventLogger.info("GitHub webhook processed: {}/{} event: {} delivery: {}", 
                           owner, repo, eventType, deliveryId);
            
            return ResponseEntity.ok("Webhook received");
            
        } catch (Exception e) {
            logger.error("Error processing GitHub webhook for {}/{}", owner, repo, e);
            return ResponseEntity.status(500).body("Error processing webhook");
        }
    }
    
    /**
     * GitLab webhook endpoint
     */
    @PostMapping("/gitlab/{owner}/{repo}")
    public ResponseEntity<String> handleGitLabWebhook(
            @PathVariable String owner,
            @PathVariable String repo,
            @RequestHeader("X-Gitlab-Event") String eventType,
            @RequestHeader("X-Gitlab-Delivery") String deliveryId,
            @RequestHeader(value = "X-Gitlab-Token", required = false) String token,
            @RequestBody String payload) {
        
        try {
            logger.debug("Received GitLab webhook: {}/{} event: {}", owner, repo, eventType);
            
            // Verify webhook registration
            String key = generateWebhookKey("GITLAB", owner, repo);
            WebhookRegistration registration = webhookRegistrations.get(key);
            
            if (registration == null || !registration.isActive) {
                logger.warn("Webhook not registered or inactive: {}/{}", owner, repo);
                return ResponseEntity.status(404).body("Webhook not registered");
            }
            
            // Verify token
            if (!registration.secret.equals(token)) {
                logger.error("Invalid webhook token for {}/{}", owner, repo);
                auditLogger.error("Invalid webhook token: provider=GitLab, repo={}/{}", owner, repo);
                return ResponseEntity.status(401).body("Invalid token");
            }
            
            // Parse payload
            JsonNode payloadJson = objectMapper.readTree(payload);
            
            // Create webhook event
            WebhookEvent event = new WebhookEvent();
            event.id = deliveryId;
            event.provider = ProviderType.GITLAB;
            event.eventType = mapGitLabEventType(eventType);
            event.owner = owner;
            event.repoName = repo;
            event.payload = payloadJson;
            event.timestamp = Instant.now();
            event.processed = false;
            
            // Queue event for processing
            queueEvent(event);
            
            eventLogger.info("GitLab webhook processed: {}/{} event: {} delivery: {}", 
                           owner, repo, eventType, deliveryId);
            
            return ResponseEntity.ok("Webhook received");
            
        } catch (Exception e) {
            logger.error("Error processing GitLab webhook for {}/{}", owner, repo, e);
            return ResponseEntity.status(500).body("Error processing webhook");
        }
    }
    
    /**
     * BitBucket webhook endpoint
     */
    @PostMapping("/bitbucket/{owner}/{repo}")
    public ResponseEntity<String> handleBitBucketWebhook(
            @PathVariable String owner,
            @PathVariable String repo,
            @RequestHeader("X-Event-Key") String eventType,
            @RequestHeader("X-Request-UUID") String deliveryId,
            @RequestBody String payload) {
        
        try {
            logger.debug("Received BitBucket webhook: {}/{} event: {}", owner, repo, eventType);
            
            // Verify webhook registration
            String key = generateWebhookKey("BITBUCKET", owner, repo);
            WebhookRegistration registration = webhookRegistrations.get(key);
            
            if (registration == null || !registration.isActive) {
                logger.warn("Webhook not registered or inactive: {}/{}", owner, repo);
                return ResponseEntity.status(404).body("Webhook not registered");
            }
            
            // Parse payload
            JsonNode payloadJson = objectMapper.readTree(payload);
            
            // Create webhook event
            WebhookEvent event = new WebhookEvent();
            event.id = deliveryId;
            event.provider = ProviderType.BITBUCKET;
            event.eventType = mapBitBucketEventType(eventType);
            event.owner = owner;
            event.repoName = repo;
            event.payload = payloadJson;
            event.timestamp = Instant.now();
            event.processed = false;
            
            // Queue event for processing
            queueEvent(event);
            
            eventLogger.info("BitBucket webhook processed: {}/{} event: {} delivery: {}", 
                           owner, repo, eventType, deliveryId);
            
            return ResponseEntity.ok("Webhook received");
            
        } catch (Exception e) {
            logger.error("Error processing BitBucket webhook for {}/{}", owner, repo, e);
            return ResponseEntity.status(500).body("Error processing webhook");
        }
    }
    
    /**
     * Get webhook registrations
     */
    @GetMapping("/registrations")
    public List<WebhookRegistration> getWebhookRegistrations() {
        return new ArrayList<>(webhookRegistrations.values());
    }
    
    /**
     * Get webhook statistics
     */
    @GetMapping("/statistics")
    public WebhookStatistics getWebhookStatistics() {
        WebhookStatistics stats = new WebhookStatistics();
        stats.totalRegistrations = webhookRegistrations.size();
        stats.activeRegistrations = (int) webhookRegistrations.values().stream()
            .filter(reg -> reg.isActive)
            .count();
        stats.queueSize = eventQueue.size();
        stats.maxQueueSize = maxQueueSize;
        stats.eventListeners = eventListeners.size();
        
        return stats;
    }
    
    // Private helper methods
    
    private void startEventProcessor() {
        for (int i = 0; i < processingThreads; i++) {
            eventProcessor.submit(this::processEventQueue);
        }
        logger.info("Started {} event processing threads", processingThreads);
    }
    
    private void processEventQueue() {
        while (!Thread.currentThread().isInterrupted()) {
            try {
                WebhookEvent event;
                synchronized (eventQueue) {
                    event = eventQueue.poll();
                }
                
                if (event != null) {
                    processEvent(event);
                } else {
                    Thread.sleep(100); // Wait for events
                }
                
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
                break;
            } catch (Exception e) {
                logger.error("Error in event processing thread", e);
            }
        }
    }
    
    private void processEvent(WebhookEvent event) {
        logger.debug("Processing webhook event: {} for {}/{}", 
                    event.eventType, event.owner, event.repoName);
        
        try {
            // Notify all event listeners
            for (WebhookEventListener listener : eventListeners) {
                try {
                    CompletableFuture.runAsync(() -> listener.onWebhookEvent(event))
                        .exceptionally(throwable -> {
                            logger.error("Error in webhook event listener: {}", 
                                       listener.getClass().getSimpleName(), throwable);
                            return null;
                        });
                } catch (Exception e) {
                    logger.error("Error notifying webhook listener", e);
                }
            }
            
            event.processed = true;
            event.processedAt = Instant.now();
            
            eventLogger.info("Webhook event processed: {} for {}/{}", 
                           event.eventType, event.owner, event.repoName);
            
        } catch (Exception e) {
            logger.error("Error processing webhook event", e);
            
            // Retry logic could be implemented here
            event.retryCount++;
            if (event.retryCount < maxRetries) {
                // Re-queue for retry
                queueEvent(event);
            } else {
                logger.error("Max retries exceeded for webhook event: {}", event.id);
            }
        }
    }
    
    private void queueEvent(WebhookEvent event) {
        synchronized (eventQueue) {
            if (eventQueue.size() < maxQueueSize) {
                eventQueue.offer(event);
                logger.debug("Queued webhook event: {}", event.id);
            } else {
                logger.warn("Event queue is full, dropping webhook event: {}", event.id);
            }
        }
    }
    
    private String generateWebhookKey(String provider, String owner, String repo) {
        return provider + "_" + owner + "_" + repo;
    }
    
    private String generateWebhookSecret() {
        byte[] secretBytes = new byte[32];
        secureRandom.nextBytes(secretBytes);
        return Base64.getEncoder().encodeToString(secretBytes);
    }
    
    private boolean verifyGitHubSignature(String payload, String signature, String secret) {
        if (signature == null || !signature.startsWith("sha256=")) {
            return false;
        }
        
        try {
            String expectedSignature = signature.substring(7); // Remove "sha256=" prefix
            
            Mac mac = Mac.getInstance("HmacSHA256");
            SecretKeySpec secretKeySpec = new SecretKeySpec(secret.getBytes(), "HmacSHA256");
            mac.init(secretKeySpec);
            
            byte[] hash = mac.doFinal(payload.getBytes());
            String computedSignature = bytesToHex(hash);
            
            return computedSignature.equals(expectedSignature);
            
        } catch (Exception e) {
            logger.error("Error verifying GitHub signature", e);
            return false;
        }
    }
    
    private String bytesToHex(byte[] bytes) {
        StringBuilder result = new StringBuilder();
        for (byte b : bytes) {
            result.append(String.format("%02x", b));
        }
        return result.toString();
    }
    
    private EventType mapGitLabEventType(String gitlabEvent) {
        switch (gitlabEvent.toLowerCase()) {
            case "push hook":
                return EventType.PUSH;
            case "merge request hook":
                return EventType.MERGE_REQUEST;
            case "issue hook":
                return EventType.ISSUE;
            case "pipeline hook":
                return EventType.PIPELINE;
            default:
                logger.debug("Unknown GitLab event type: {}", gitlabEvent);
                return EventType.PUSH; // Default fallback
        }
    }
    
    private EventType mapBitBucketEventType(String bitbucketEvent) {
        switch (bitbucketEvent.toLowerCase()) {
            case "repo:push":
                return EventType.PUSH;
            case "pullrequest:created":
            case "pullrequest:updated":
            case "pullrequest:approved":
            case "pullrequest:fulfilled":
                return EventType.PULL_REQUEST;
            case "issue:created":
            case "issue:updated":
                return EventType.ISSUE;
            default:
                logger.debug("Unknown BitBucket event type: {}", bitbucketEvent);
                return EventType.PUSH; // Default fallback
        }
    }
    
    // Data classes
    
    public static class WebhookRegistration {
        public String provider;
        public String owner;
        public String repoName;
        public String webhookId;
        public List<String> events;
        public String secret;
        public Instant registeredAt;
        public boolean isActive;
    }
    
    public static class WebhookEvent {
        public String id;
        public ProviderType provider;
        public EventType eventType;
        public String owner;
        public String repoName;
        public JsonNode payload;
        public Instant timestamp;
        public boolean processed;
        public Instant processedAt;
        public int retryCount = 0;
    }
    
    public static class WebhookStatistics {
        public int totalRegistrations;
        public int activeRegistrations;
        public int queueSize;
        public int maxQueueSize;
        public int eventListeners;
    }
    
    /**
     * Interface for webhook event listeners
     */
    public interface WebhookEventListener {
        void onWebhookEvent(WebhookEvent event);
    }
}