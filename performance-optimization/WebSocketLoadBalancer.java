package com.tiptech.tipqaweb.performance;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Component;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import com.tiptech.tipqadatamodel.dao.ServiceRegistryDAO;
import com.tiptech.tipqadatamodel.domain.ServiceRegistry;

import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicLong;

/**
 * WebSocket Load Balancer for distributing WebSocket connections across multiple servers
 * Provides intelligent load balancing algorithms and health monitoring for WebSocket servers
 * 
 * Author: Performance Optimization Agent
 * Date: 2025-07-31
 */
@Component
public class WebSocketLoadBalancer {
    
    private static final Logger logger = LogManager.getLogger(WebSocketLoadBalancer.class);
    
    @Autowired
    private ServiceRegistryDAO serviceRegistryDAO;
    
    @Autowired
    private SimpMessagingTemplate messagingTemplate;
    
    @Value("${websocket.loadbalancer.algorithm:ROUND_ROBIN}")
    private String loadBalancingAlgorithm;
    
    @Value("${websocket.loadbalancer.health.check.interval:30}")
    private int healthCheckIntervalSeconds;
    
    @Value("${websocket.loadbalancer.connection.threshold:0.8}")
    private double connectionThreshold;
    
    @Value("${websocket.loadbalancer.failover.enabled:true}")
    private boolean failoverEnabled;
    
    // Load balancing algorithms
    public enum LoadBalancingAlgorithm {
        ROUND_ROBIN,
        LEAST_CONNECTIONS,
        WEIGHTED_ROUND_ROBIN,
        CONSISTENT_HASH,
        RESOURCE_BASED
    }
    
    // Active WebSocket servers
    private final Map<String, WebSocketServerInfo> activeServers = new ConcurrentHashMap<>();
    private final AtomicInteger roundRobinCounter = new AtomicInteger(0);
    private final AtomicLong totalRequests = new AtomicLong(0);
    private final AtomicLong totalFailovers = new AtomicLong(0);
    
    // Background tasks
    private ScheduledExecutorService executorService;
    
    @PostConstruct
    public void initialize() {
        executorService = Executors.newScheduledThreadPool(2);
        
        // Schedule server health checks
        executorService.scheduleAtFixedRate(
            this::performHealthChecks, 
            healthCheckIntervalSeconds, 
            healthCheckIntervalSeconds, 
            TimeUnit.SECONDS
        );
        
        // Schedule server registry synchronization
        executorService.scheduleAtFixedRate(
            this::synchronizeServerRegistry, 
            30, 
            30, 
            TimeUnit.SECONDS
        );
        
        // Initialize with current active servers
        synchronizeServerRegistry();
        
        logger.info("WebSocket Load Balancer initialized with algorithm: {}", loadBalancingAlgorithm);
    }
    
    @PreDestroy
    public void cleanup() {
        if (executorService != null) {
            executorService.shutdown();
            try {
                if (!executorService.awaitTermination(10, TimeUnit.SECONDS)) {
                    executorService.shutdownNow();
                }
            } catch (InterruptedException e) {
                executorService.shutdownNow();
                Thread.currentThread().interrupt();
            }
        }
        logger.info("WebSocket Load Balancer cleanup completed");
    }
    
    /**
     * Select the best WebSocket server for a new connection
     */
    public WebSocketServerInfo selectServer(String clientInfo, String businessUnit) {
        totalRequests.incrementAndGet();
        
        List<WebSocketServerInfo> availableServers = getHealthyServers();
        
        if (availableServers.isEmpty()) {
            logger.error("No healthy WebSocket servers available");
            return null;
        }
        
        WebSocketServerInfo selectedServer = null;
        LoadBalancingAlgorithm algorithm = LoadBalancingAlgorithm.valueOf(loadBalancingAlgorithm);
        
        switch (algorithm) {
            case ROUND_ROBIN:
                selectedServer = roundRobinSelection(availableServers);
                break;
            case LEAST_CONNECTIONS:
                selectedServer = leastConnectionsSelection(availableServers);
                break;
            case WEIGHTED_ROUND_ROBIN:
                selectedServer = weightedRoundRobinSelection(availableServers);
                break;
            case CONSISTENT_HASH:
                selectedServer = consistentHashSelection(availableServers, clientInfo);
                break;
            case RESOURCE_BASED:
                selectedServer = resourceBasedSelection(availableServers);
                break;
            default:
                selectedServer = roundRobinSelection(availableServers);
        }
        
        if (selectedServer != null) {
            selectedServer.incrementConnections();
            logger.debug("Selected server {} for client {} using {} algorithm", 
                        selectedServer.getServerId(), clientInfo, algorithm);
        }
        
        return selectedServer;
    }
    
    /**
     * Handle server failover when a server becomes unavailable
     */
    public void handleServerFailover(String failedServerId) {
        WebSocketServerInfo failedServer = activeServers.get(failedServerId);
        if (failedServer != null) {
            failedServer.markAsUnhealthy();
            totalFailovers.incrementAndGet();
            
            logger.warn("Server {} marked as unhealthy, initiating failover", failedServerId);
            
            if (failoverEnabled) {
                redistributeConnections(failedServer);
            }
        }
    }
    
    /**
     * Update server connection count
     */
    public void updateServerConnections(String serverId, int connectionCount) {
        WebSocketServerInfo server = activeServers.get(serverId);
        if (server != null) {
            server.setCurrentConnections(connectionCount);
            server.updateLastHeartbeat();
        }
    }
    
    /**
     * Update server resource usage
     */
    public void updateServerResources(String serverId, double cpuUsage, double memoryUsage) {
        WebSocketServerInfo server = activeServers.get(serverId);
        if (server != null) {
            server.setCpuUsage(cpuUsage);
            server.setMemoryUsage(memoryUsage);
            server.updateLastHeartbeat();
        }
    }
    
    /**
     * Get load balancer statistics
     */
    public LoadBalancerStats getLoadBalancerStats() {
        List<WebSocketServerInfo> healthy = getHealthyServers();
        int totalConnections = healthy.stream().mapToInt(WebSocketServerInfo::getCurrentConnections).sum();
        int totalCapacity = healthy.stream().mapToInt(WebSocketServerInfo::getMaxConnections).sum();
        
        return new LoadBalancerStats(
            activeServers.size(),
            healthy.size(),
            totalConnections,
            totalCapacity,
            totalRequests.get(),
            totalFailovers.get(),
            LoadBalancingAlgorithm.valueOf(loadBalancingAlgorithm)
        );
    }
    
    /**
     * Get healthy servers list
     */
    private List<WebSocketServerInfo> getHealthyServers() {
        return activeServers.values().stream()
            .filter(WebSocketServerInfo::isHealthy)
            .filter(server -> server.getCurrentConnections() < server.getMaxConnections() * connectionThreshold)
            .toList();
    }
    
    /**
     * Round robin server selection
     */
    private WebSocketServerInfo roundRobinSelection(List<WebSocketServerInfo> servers) {
        if (servers.isEmpty()) return null;
        
        int index = roundRobinCounter.getAndIncrement() % servers.size();
        return servers.get(index);
    }
    
    /**
     * Least connections server selection
     */
    private WebSocketServerInfo leastConnectionsSelection(List<WebSocketServerInfo> servers) {
        return servers.stream()
            .min((s1, s2) -> Integer.compare(s1.getCurrentConnections(), s2.getCurrentConnections()))
            .orElse(null);
    }
    
    /**
     * Weighted round robin server selection
     */
    private WebSocketServerInfo weightedRoundRobinSelection(List<WebSocketServerInfo> servers) {
        // Find server with highest weight-to-connections ratio
        return servers.stream()
            .max((s1, s2) -> Double.compare(
                (double) s1.getWeight() / (s1.getCurrentConnections() + 1),
                (double) s2.getWeight() / (s2.getCurrentConnections() + 1)
            ))
            .orElse(null);
    }
    
    /**
     * Consistent hash server selection
     */
    private WebSocketServerInfo consistentHashSelection(List<WebSocketServerInfo> servers, String clientInfo) {
        if (servers.isEmpty()) return null;
        
        int hash = Math.abs(clientInfo.hashCode());
        int index = hash % servers.size();
        return servers.get(index);
    }
    
    /**
     * Resource-based server selection
     */
    private WebSocketServerInfo resourceBasedSelection(List<WebSocketServerInfo> servers) {
        return servers.stream()
            .min((s1, s2) -> Double.compare(
                s1.getCpuUsage() + s1.getMemoryUsage(),
                s2.getCpuUsage() + s2.getMemoryUsage()
            ))
            .orElse(null);
    }
    
    /**
     * Redistribute connections from failed server
     */
    private void redistributeConnections(WebSocketServerInfo failedServer) {
        List<WebSocketServerInfo> healthyServers = getHealthyServers();
        
        if (healthyServers.isEmpty()) {
            logger.error("No healthy servers available for failover");
            return;
        }
        
        int connectionsToRedistribute = failedServer.getCurrentConnections();
        int connectionsPerServer = connectionsToRedistribute / healthyServers.size();
        int remainder = connectionsToRedistribute % healthyServers.size();
        
        for (int i = 0; i < healthyServers.size(); i++) {
            WebSocketServerInfo server = healthyServers.get(i);
            int additionalConnections = connectionsPerServer + (i < remainder ? 1 : 0);
            server.addConnections(additionalConnections);
        }
        
        failedServer.setCurrentConnections(0);
        
        logger.info("Redistributed {} connections from failed server {} to {} healthy servers", 
                   connectionsToRedistribute, failedServer.getServerId(), healthyServers.size());
    }
    
    /**
     * Perform health checks on all servers
     */
    private void performHealthChecks() {
        long currentTime = System.currentTimeMillis();
        int unhealthyCount = 0;
        
        for (WebSocketServerInfo server : activeServers.values()) {
            // Check if server hasn't sent heartbeat recently
            if (currentTime - server.getLastHeartbeat() > (healthCheckIntervalSeconds * 2 * 1000L)) {
                if (server.isHealthy()) {
                    server.markAsUnhealthy();
                    unhealthyCount++;
                    logger.warn("Server {} marked as unhealthy due to missing heartbeat", server.getServerId());
                }
            } else if (!server.isHealthy()) {
                // Server is back online
                server.markAsHealthy();
                logger.info("Server {} marked as healthy", server.getServerId());
            }
        }
        
        if (unhealthyCount > 0) {
            logger.warn("Health check completed: {} servers marked as unhealthy", unhealthyCount);
        }
    }
    
    /**
     * Synchronize with service registry
     */
    private void synchronizeServerRegistry() {
        try {
            List<ServiceRegistry> registeredServices = serviceRegistryDAO.getActiveServices();
            
            // Add new servers
            for (ServiceRegistry service : registeredServices) {
                if (!activeServers.containsKey(service.getServiceId())) {
                    WebSocketServerInfo serverInfo = new WebSocketServerInfo(
                        service.getServiceId(),
                        service.getServiceHost(),
                        service.getServicePort(),
                        1000, // Default max connections
                        1, // Default weight
                        System.currentTimeMillis()
                    );
                    activeServers.put(service.getServiceId(), serverInfo);
                    logger.info("Added new WebSocket server: {}", service.getServiceId());
                }
            }
            
            // Remove inactive servers
            List<String> activeServiceIds = registeredServices.stream()
                .map(ServiceRegistry::getServiceId)
                .toList();
            
            activeServers.entrySet().removeIf(entry -> {
                if (!activeServiceIds.contains(entry.getKey())) {
                    logger.info("Removed inactive WebSocket server: {}", entry.getKey());
                    return true;
                }
                return false;
            });
            
        } catch (Exception e) {
            logger.error("Error synchronizing server registry", e);
        }
    }
    
    /**
     * WebSocket server information holder
     */
    public static class WebSocketServerInfo {
        private final String serverId;
        private final String host;
        private final int port;
        private final int maxConnections;
        private final int weight;
        private volatile int currentConnections;
        private volatile boolean healthy;
        private volatile long lastHeartbeat;
        private volatile double cpuUsage;
        private volatile double memoryUsage;
        
        public WebSocketServerInfo(String serverId, String host, int port, int maxConnections, 
                                 int weight, long lastHeartbeat) {
            this.serverId = serverId;
            this.host = host;
            this.port = port;
            this.maxConnections = maxConnections;
            this.weight = weight;
            this.currentConnections = 0;
            this.healthy = true;
            this.lastHeartbeat = lastHeartbeat;
            this.cpuUsage = 0.0;
            this.memoryUsage = 0.0;
        }
        
        public String getServerId() { return serverId; }
        public String getHost() { return host; }
        public int getPort() { return port; }
        public int getMaxConnections() { return maxConnections; }
        public int getWeight() { return weight; }
        public int getCurrentConnections() { return currentConnections; }
        public boolean isHealthy() { return healthy; }
        public long getLastHeartbeat() { return lastHeartbeat; }
        public double getCpuUsage() { return cpuUsage; }
        public double getMemoryUsage() { return memoryUsage; }
        
        public void setCurrentConnections(int connections) { this.currentConnections = connections; }
        public void incrementConnections() { this.currentConnections++; }
        public void decrementConnections() { this.currentConnections = Math.max(0, this.currentConnections - 1); }
        public void addConnections(int count) { this.currentConnections += count; }
        public void markAsHealthy() { this.healthy = true; }
        public void markAsUnhealthy() { this.healthy = false; }
        public void updateLastHeartbeat() { this.lastHeartbeat = System.currentTimeMillis(); }
        public void setCpuUsage(double cpuUsage) { this.cpuUsage = cpuUsage; }
        public void setMemoryUsage(double memoryUsage) { this.memoryUsage = memoryUsage; }
        
        public double getConnectionUtilization() {
            return maxConnections > 0 ? (double) currentConnections / maxConnections : 0;
        }
        
        public double getResourceScore() {
            return (cpuUsage + memoryUsage + getConnectionUtilization()) / 3.0;
        }
    }
    
    /**
     * Load balancer statistics holder
     */
    public static class LoadBalancerStats {
        private final int totalServers;
        private final int healthyServers;
        private final int totalConnections;
        private final int totalCapacity;
        private final long totalRequests;
        private final long totalFailovers;
        private final LoadBalancingAlgorithm algorithm;
        
        public LoadBalancerStats(int totalServers, int healthyServers, int totalConnections, 
                               int totalCapacity, long totalRequests, long totalFailovers,
                               LoadBalancingAlgorithm algorithm) {
            this.totalServers = totalServers;
            this.healthyServers = healthyServers;
            this.totalConnections = totalConnections;
            this.totalCapacity = totalCapacity;
            this.totalRequests = totalRequests;
            this.totalFailovers = totalFailovers;
            this.algorithm = algorithm;
        }
        
        public int getTotalServers() { return totalServers; }
        public int getHealthyServers() { return healthyServers; }
        public int getTotalConnections() { return totalConnections; }
        public int getTotalCapacity() { return totalCapacity; }
        public long getTotalRequests() { return totalRequests; }
        public long getTotalFailovers() { return totalFailovers; }
        public LoadBalancingAlgorithm getAlgorithm() { return algorithm; }
        
        public double getCapacityUtilization() {
            return totalCapacity > 0 ? (double) totalConnections / totalCapacity : 0;
        }
        
        public double getServerHealthRatio() {
            return totalServers > 0 ? (double) healthyServers / totalServers : 0;
        }
        
        public double getFailoverRate() {
            return totalRequests > 0 ? (double) totalFailovers / totalRequests : 0;
        }
    }
}