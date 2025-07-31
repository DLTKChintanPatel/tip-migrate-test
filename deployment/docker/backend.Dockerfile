# Multi-stage build for TIP QA Backend Services
# Based on discovered Maven multi-module structure

FROM maven:3.9.6-openjdk-17-slim AS build

WORKDIR /app

# Copy parent pom first for dependency caching
COPY code/server/pom.xml ./

# Copy module poms
COPY code/server/TipQADataModel/pom.xml ./TipQADataModel/
COPY code/server/TipQAServices/pom.xml ./TipQAServices/
COPY code/server/TipQAWeb/pom.xml ./TipQAWeb/

# Download dependencies (cached layer)
RUN mvn dependency:go-offline -B

# Copy source code
COPY code/server/ ./

# Build the application
RUN mvn clean package -DskipTests -B

# Runtime stage
FROM openjdk:17-jre-slim

# Install necessary packages
RUN apt-get update && apt-get install -y \
    curl \
    netcat-traditional \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy built artifacts
COPY --from=build /app/TipQAWeb/target/*.war ./app.war

# Copy any additional libs if needed
COPY --from=build /app/TipQADataModel/target/*.jar ./libs/datamodel.jar
COPY --from=build /app/TipQAServices/target/*.jar ./libs/services.jar

# Create application user
RUN groupadd -r tipqa && useradd -r -g tipqa tipqa
RUN chown -R tipqa:tipqa /app
USER tipqa

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=60s --retries=3 \
    CMD curl -f http://localhost:8080/actuator/health || exit 1

# Environment variables
ENV JAVA_OPTS="-Xmx2g -Xms1g" \
    SERVER_PORT=8080 \
    SPRING_PROFILES_ACTIVE=docker

# Expose port
EXPOSE 8080

# Entry point with JVM tuning for containers
ENTRYPOINT ["sh", "-c", "java $JAVA_OPTS -Djava.security.egd=file:/dev/./urandom -jar app.war"]