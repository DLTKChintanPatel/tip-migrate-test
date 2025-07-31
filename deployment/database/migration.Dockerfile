# Database Migration Container
FROM flyway/flyway:10-alpine

# Install PostgreSQL client for connection testing
USER root
RUN apk add --no-cache postgresql-client

# Copy migration scripts
COPY deployment/database/migrations/ /flyway/sql/

# Copy custom configuration
COPY deployment/database/flyway.conf /flyway/conf/

# Set permissions
RUN chown -R flyway:flyway /flyway/sql /flyway/conf

USER flyway

# Default command
CMD ["migrate"]