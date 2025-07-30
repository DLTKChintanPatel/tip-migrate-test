# WebSocket Redis Integration Implementation

## Overview

This implementation enhances the existing TIP QA WebSocket infrastructure with Redis pub/sub for multi-server message broadcasting, addressing the critical issue of record lock synchronization across multiple WebSocket servers.

## Architecture

### Current State (Before Enhancement)
- Simple Spring WebSocket configuration with STOMP protocol
- Database-backed MessageJob system for multi-node messaging
- Basic PushNotificationService using SimpMessagingTemplate
- Local session management without clustering

### Enhanced State (After Implementation)
- Redis pub/sub integration for real-time multi-server messaging
- Redis-backed session clustering and management
- Enhanced PushNotificationService with Redis backend
- Comprehensive topic management system
- Load balancer configurations for WebSocket support
- Full STOMP protocol compatibility maintained

## Key Components

### 1. Redis Configuration (`RedisConfig.java`)

**Purpose**: Central Redis configuration for pub/sub and session management

**Key Features**:
- Connection factory configuration with customizable host/port/password
- Multiple Redis channels for different message types:
  - `lock_record`: For record lock/unlock events
  - `websocket_messages`: For general WebSocket message broadcasting
  - `session_events`: For session lifecycle events
- Spring Session integration for HTTP session clustering
- Message listener container setup

**Channels**:
```java
@Bean
public ChannelTopic lockRecordTopic() {
    return new ChannelTopic("lock_record");
}

@Bean
public ChannelTopic websocketMessageTopic() {
    return new ChannelTopic("websocket_messages");
}

@Bean
public ChannelTopic sessionEventsTopic() {
    return new ChannelTopic("session_events");
}
```

### 2. Enhanced WebSocket Configuration (`WebSocketConfig.java`)

**Purpose**: Enhanced WebSocket configuration with Redis integration

**Key Enhancements**:
- Multiple STOMP endpoints (`/connect` with SockJS, `/ws` direct)
- Custom handshake interceptor for session management
- Enhanced destination prefixes for better message routing
- Heartbeat configuration for connection health
- CORS support with proper origin patterns

**Endpoints**:
- `/connect`: SockJS-enabled endpoint with fallback support
- `/ws`: Direct WebSocket endpoint for modern clients

### 3. Redis Message Subscriber (`RedisMessageSubscriber.java`)

**Purpose**: Handles incoming Redis pub/sub messages and distributes them to local WebSocket clients

**Message Types Handled**:
- **Lock Record Events**: Broadcasts record lock/unlock notifications
- **WebSocket Messages**: Distributes messages to topics or specific sessions
- **Session Events**: Handles session creation/destruction/heartbeat events

**Key Methods**:
```java
public void receiveMessage(String message, String channel) {
    switch (channel) {
        case "lock_record":
            handleLockRecordEvent(message);
            break;
        case "websocket_messages":
            handleWebSocketMessage(message);
            break;
        case "session_events":
            handleSessionEvent(message);
            break;
    }
}
```

### 4. WebSocket Session Registry (`WebSocketSessionRegistry.java`)

**Purpose**: Redis-backed session management with clustering support

**Key Features**:
- Local and Redis session storage
- Global session counting
- Node-specific session tracking
- Heartbeat management
- Automatic session cleanup

**Redis Keys Used**:
- `websocket:session:{sessionId}`: Individual session data
- `websocket:node:sessions:{nodeId}`: Sessions per node
- `websocket:global:session:count`: Global session counter

### 5. Enhanced Push Notification Service (`EnhancedPushNotificationService.java`)

**Purpose**: Redis-enabled notification service replacing database-backed messaging

**Key Methods**:
- `publish(String topic, String message)`: Broadcasts to topic locally and via Redis
- `publishToUser(String sessionId, String destination, Object message)`: User-specific messaging
- `publishLockEvent(...)`: Specialized lock event publishing
- `publishRefreshNotification(...)`: Sends refresh notifications for record updates

**Message Flow**:
1. Local WebSocket clients receive messages immediately
2. Messages are published to Redis for other nodes
3. Other nodes receive via Redis and broadcast to their local clients

### 6. Redis Topic Manager (`RedisTopicManager.java`)

**Purpose**: Comprehensive topic management with Redis backend

**Features**:
- Dynamic topic creation/deletion
- Subscription management per user/session
- Topic metadata storage
- Subscriber counting and analytics
- Automatic cleanup of inactive topics

**Key Operations**:
- `createTopic()`: Creates new topic with metadata
- `subscribeToTopic()`: Adds user to topic subscribers
- `unsubscribeFromTopic()`: Removes user from topic
- `getTopicsWithSubscriberCounts()`: Analytics and monitoring

### 7. WebSocket Message Controller (`WebSocketMessageController.java`)

**Purpose**: STOMP message handling with full protocol compatibility

**Message Mappings**:
- `/app/heartbeat`: Client heartbeat handling
- `/app/record/lock`: Record lock/unlock requests
- `/app/record/refresh`: Record refresh notifications
- `/app/broadcast`: General broadcasting
- `/app/session/status`: Session status queries

**STOMP Compatibility**:
- Maintains existing `/topics/` and `/queues/` destinations
- Supports user-specific destinations (`/user/`)
- Proper message acknowledgment and error handling

### 8. Load Balancer Configurations

#### NGINX Configuration (`nginx-websocket.conf`)
- IP-based sticky sessions for WebSocket connections
- Proper WebSocket upgrade header handling
- Health check configuration
- CORS support for cross-origin connections
- SSL/TLS termination

#### Apache Configuration (`apache-websocket.conf`)
- mod_proxy_wstunnel for WebSocket support
- Balancer manager for monitoring
- Session affinity with route-based stickiness
- Comprehensive security headers

## Data Transfer Objects (DTOs)

### WebSocketMessage
```java
public class WebSocketMessage {
    private String messageId;
    private String destination;
    private String targetSession;
    private Object payload;
    private String sourceNodeId;
    private Date timestamp;
    private String messageType;
}
```

### LockRecordEvent
```java
public class LockRecordEvent {
    private String recordId;
    private String recordType;
    private String action; // LOCK, UNLOCK, REFRESH
    private String userId;
    private String sessionId;
    private String nodeId;
    private Date timestamp;
}
```

### SessionEvent
```java
public class SessionEvent {
    private String sessionId;
    private String nodeId;
    private String eventType; // SESSION_CREATED, SESSION_DESTROYED, HEARTBEAT
    private Date timestamp;
    private String userId;
}
```

## Redis Data Structures

### Session Storage
```
Key: websocket:session:{sessionId}
Value: SessionInfo JSON object
Expiry: 1 hour
```

### Topic Registry
```
Key: websocket:topics:registry
Type: Set
Members: Topic names
```

### Topic Subscribers
```
Key: websocket:topic:subscribers:{topicName}
Type: Set
Members: userId:sessionId pairs
```

### Node Sessions
```
Key: websocket:node:sessions:{nodeId}
Type: Set
Members: Session IDs
```

## Message Broadcasting Flow

### Record Lock Event Flow
1. User performs lock action on Node A
2. WebSocket controller receives lock request
3. EnhancedPushNotificationService publishes lock event:
   - Immediately broadcasts to local clients on Node A
   - Publishes LockRecordEvent to Redis `lock_record` channel
4. Other nodes (B, C) receive Redis message
5. RedisMessageSubscriber on nodes B, C processes the event
6. Local clients on nodes B, C receive lock notification
7. All users across all nodes see the lock state change

### Multi-Server Session Management
1. User connects to WebSocket on Node A
2. WebSocketEventListener detects connection
3. WebSocketSessionRegistry registers session:
   - Stores locally for fast access
   - Stores in Redis for global visibility
   - Publishes SESSION_CREATED event
4. Other nodes receive session event and update their registry
5. Global session count is maintained across all nodes

## Testing

### Comprehensive Test Suite (`WebSocketIntegrationTest.java`)

**Test Coverage**:
- WebSocket connection establishment
- Heartbeat message handling
- Lock record broadcasting
- Redis topic management
- Session registry with Redis
- Redis pub/sub messaging
- Multi-server message broadcasting

**Test Types**:
- Unit tests for individual components
- Integration tests for end-to-end flows
- Redis integration tests
- WebSocket connection tests

## Configuration

### Maven Dependencies Added
```xml
<!-- Redis dependencies -->
<dependency>
    <groupId>org.springframework.data</groupId>
    <artifactId>spring-data-redis</artifactId>
    <version>3.3.0</version>
</dependency>
<dependency>
    <groupId>redis.clients</groupId>
    <artifactId>jedis</artifactId>
    <version>5.1.3</version>
</dependency>
<dependency>
    <groupId>org.springframework.session</groupId>
    <artifactId>spring-session-data-redis</artifactId>
    <version>3.3.0</version>
</dependency>
```

### Redis Properties (`redis-websocket.properties`)
- Redis connection settings
- Channel names configuration
- Session timeout settings
- Topic management parameters
- Performance tuning options

## Deployment Considerations

### Redis Deployment
- Redis server should be deployed in cluster mode for production
- Consider Redis Sentinel for high availability
- Configure appropriate memory limits and persistence settings
- Monitor Redis memory usage and connection counts

### Load Balancer Setup
- Use sticky sessions for WebSocket connections
- Configure health checks for backend servers
- Set appropriate timeout values for WebSocket connections
- Enable CORS for cross-origin WebSocket connections

### Application Configuration
- Set Redis connection parameters via environment variables
- Configure appropriate session timeouts
- Enable monitoring and metrics collection
- Set up proper logging levels

## Benefits Achieved

### Original Problem Resolution
- **Record Lock Synchronization**: All servers now receive lock/unlock events via Redis
- **Multi-User Conflicts**: Users get real-time notifications when records are locked by others
- **Session Consistency**: Session state is shared across all servers

### Additional Benefits
- **Scalability**: Easy horizontal scaling with Redis as message broker
- **Reliability**: Redis provides persistent message delivery
- **Performance**: Local caching with Redis backup ensures fast access
- **Monitoring**: Comprehensive session and topic analytics
- **Flexibility**: Support for various message types and routing patterns

### Backward Compatibility
- All existing STOMP endpoints continue to work
- Existing client code requires no changes
- Database-backed MessageJob system can be phased out gradually
- Original PushNotificationService interface maintained

## Monitoring and Operations

### Key Metrics
- Active WebSocket connections per node
- Global session count
- Topic subscription counts
- Redis pub/sub message rates
- Message delivery latency

### Health Checks
- WebSocket endpoint availability
- Redis connection health
- Session registry consistency
- Topic management operations

### Troubleshooting
- Check Redis connectivity and performance
- Monitor WebSocket connection errors
- Verify load balancer sticky session configuration
- Review session cleanup and expiry settings

## Future Enhancements

### Potential Improvements
- Message persistence for offline clients
- Advanced topic hierarchies and routing
- WebSocket connection pooling optimization
- Enhanced security with authentication tokens
- Real-time analytics dashboard
- Message delivery guarantees and acknowledgments

This implementation provides a robust, scalable solution for multi-server WebSocket communication while maintaining full compatibility with the existing STOMP-based infrastructure.