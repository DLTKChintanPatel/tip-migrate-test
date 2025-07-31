# WebSocket Server Dockerfile for Record Locking
# Optimized for real-time communication and Redis Pub/Sub integration

FROM maven:3.9.6-openjdk-17-slim AS build

WORKDIR /app

# Copy server configuration for WebSocket functionality
COPY code/server/pom.xml ./
COPY code/server/TipQADataModel/pom.xml ./TipQADataModel/
COPY code/server/TipQAServices/pom.xml ./TipQAServices/
COPY code/server/TipQAWeb/pom.xml ./TipQAWeb/

# Download dependencies
RUN mvn dependency:go-offline -B

# Copy source code
COPY code/server/ ./

# Build with WebSocket and Redis support
RUN mvn clean package -DskipTests -B -Pwebsocket

# Runtime stage optimized for WebSocket connections
FROM openjdk:17-jre-slim

# Install packages for WebSocket server
RUN apt-get update && apt-get install -y \
    curl \
    netcat-traditional \
    redis-tools \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy built application
COPY --from=build /app/TipQAWeb/target/*.war ./websocket-server.war

# Create application user
RUN groupadd -r tipqa && useradd -r -g tipqa tipqa
RUN chown -R tipqa:tipqa /app
USER tipqa

# WebSocket-specific health check
HEALTHCHECK --interval=15s --timeout=3s --start-period=30s --retries=3 \
    CMD curl -f http://localhost:8081/ws/health || exit 1

# Environment variables for WebSocket server
ENV JAVA_OPTS="-Xmx1g -Xms512m -XX:+UseG1GC -XX:G1HeapRegionSize=16m" \
    SERVER_PORT=8081 \
    WEBSOCKET_PORT=8081 \
    SPRING_PROFILES_ACTIVE=websocket,docker \
    REDIS_HOST=redis-cluster \
    REDIS_PORT=6379 \
    WEBSOCKET_MAX_CONNECTIONS=1000 \
    WEBSOCKET_BUFFER_SIZE=8192

# Expose WebSocket port
EXPOSE 8081

# Entry point optimized for WebSocket performance
ENTRYPOINT ["sh", "-c", "java $JAVA_OPTS -Dserver.port=$SERVER_PORT -Dwebsocket.port=$WEBSOCKET_PORT -jar websocket-server.war"]