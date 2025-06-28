# Smart Search Deployment Guide

## Overview
This guide provides comprehensive instructions for deploying the TIP Smart Search feature with Azure OpenAI integration.

## Prerequisites

### System Requirements
- Java 11 or higher
- Spring Boot 2.7+
- SQL Server 2016 or higher
- Node.js 16+ (for Angular frontend)
- Azure OpenAI service subscription

### Database Requirements
- SQL Server instance with appropriate permissions
- Database for TIP application
- Network connectivity to database server

### Azure OpenAI Requirements
- Azure subscription with OpenAI service enabled
- Deployed GPT-3.5-turbo or GPT-4 model
- API key and endpoint configuration

## Database Setup

### 1. Run Migration Scripts
Execute the database migration scripts in order:

```sql
-- 1. Create tables and indexes
sqlcmd -S [server] -d [database] -i database/V1__Create_NLS_Tables.sql

-- 2. Validate schema
sqlcmd -S [server] -d [database] -i database/test_nls_schema_validation.sql

-- 3. Test CRUD operations
sqlcmd -S [server] -d [database] -i database/test_nls_crud_operations.sql
```

### 2. Verify Database Setup
Ensure all tables are created:
- `nls_prompts` - System prompts for AI processing
- `nls_history` - User query history and analytics
- `nls_settings` - Configuration settings

## Backend Configuration

### 1. Environment-Specific Properties

#### Development Environment
Copy `config/application-development.properties` to your application:
```properties
# Azure OpenAI Configuration
ai.azure.key=${AZURE_OPENAI_KEY}
ai.azure.endpoint=${AZURE_OPENAI_ENDPOINT}
ai.azure.deployment=${AZURE_OPENAI_DEPLOYMENT}
ai.azure.apiVersion=2023-05-15

# Database Configuration
spring.datasource.url=jdbc:sqlserver://localhost:1433;databaseName=TIP_DEV
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}

# NLS Configuration
nls.ai.maxTokens=1000
nls.ai.temperature=0.7
nls.cache.enabled=true
nls.cache.ttlHours=24
nls.security.maxQueryLength=500
nls.security.rateLimit.requestsPerMinute=20
```

#### Staging Environment
Copy `config/application-staging.properties`:
```properties
# Production-like settings with monitoring
ai.azure.key=${AZURE_OPENAI_KEY_STAGING}
ai.azure.endpoint=${AZURE_OPENAI_ENDPOINT_STAGING}
ai.azure.deployment=${AZURE_OPENAI_DEPLOYMENT_STAGING}

spring.datasource.url=jdbc:sqlserver://staging-db:1433;databaseName=TIP_STAGING
nls.security.rateLimit.requestsPerMinute=50
```

#### Production Environment
Copy `config/application-production.properties`:
```properties
# Enhanced security and performance
ai.azure.key=${AZURE_OPENAI_KEY_PROD}
ai.azure.endpoint=${AZURE_OPENAI_ENDPOINT_PROD}
ai.azure.deployment=${AZURE_OPENAI_DEPLOYMENT_PROD}

spring.datasource.url=jdbc:sqlserver://prod-db:1433;databaseName=TIP_PROD
nls.security.rateLimit.requestsPerMinute=100
nls.security.audit.enabled=true
```

### 2. Environment Variables
Set the following environment variables:

```bash
# Azure OpenAI
export AZURE_OPENAI_KEY="your-azure-openai-api-key"
export AZURE_OPENAI_ENDPOINT="https://your-resource.openai.azure.com/"
export AZURE_OPENAI_DEPLOYMENT="your-deployment-name"

# Database
export DB_USERNAME="tip_application"
export DB_PASSWORD="secure_password"

# Application
export SPRING_PROFILES_ACTIVE="production"
export SERVER_PORT="8080"
```

### 3. Security Configuration
Ensure proper security settings:

```properties
# SSL/TLS (Production)
server.ssl.enabled=true
server.ssl.key-store=classpath:keystore.p12
server.ssl.key-store-password=${SSL_KEYSTORE_PASSWORD}
server.ssl.key-store-type=PKCS12

# Session Management
server.servlet.session.timeout=30m
server.servlet.session.cookie.secure=true
server.servlet.session.cookie.http-only=true

# Security Headers
server.servlet.session.cookie.same-site=strict
```

## Frontend Configuration

### 1. Angular Build Configuration
Update `environment.prod.ts`:
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://your-domain.com/api',
  smartSearch: {
    maxQueryLength: 500,
    enableCache: true,
    defaultTimeout: 30000
  }
};
```

### 2. Build and Deploy
```bash
# Install dependencies
npm install

# Build for production
ng build --prod

# Deploy to web server
cp -r dist/* /var/www/html/
```

## Deployment Steps

### 1. Backend Deployment

#### Using Docker
```dockerfile
FROM openjdk:11-jre-slim

COPY target/tip-smart-search.jar app.jar
COPY config/ /app/config/

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "/app.jar"]
```

Build and run:
```bash
docker build -t tip-smart-search .
docker run -d -p 8080:8080 \
  -e SPRING_PROFILES_ACTIVE=production \
  -e AZURE_OPENAI_KEY="your-key" \
  -e DB_USERNAME="tip_user" \
  -e DB_PASSWORD="secure_password" \
  tip-smart-search
```

#### Using JAR Deployment
```bash
# Build application
mvn clean package -Pprod

# Deploy JAR
java -jar target/tip-smart-search.jar \
  --spring.profiles.active=production \
  --server.port=8080
```

### 2. Frontend Deployment

#### Nginx Configuration
```nginx
server {
    listen 443 ssl;
    server_name your-domain.com;

    ssl_certificate /path/to/certificate.crt;
    ssl_certificate_key /path/to/private.key;

    location / {
        root /var/www/html;
        try_files $uri $uri/ /index.html;
    }

    location /api/ {
        proxy_pass http://localhost:8080/api/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

## Health Checks and Monitoring

### 1. Health Check Endpoints
Monitor these endpoints:
- `GET /api/nls/health` - Service health
- `GET /actuator/health` - Spring Boot health
- `GET /actuator/metrics` - Application metrics

### 2. Monitoring Setup
```yaml
# docker-compose.yml for monitoring
version: '3.8'
services:
  app:
    image: tip-smart-search
    ports:
      - "8080:8080"
    environment:
      - SPRING_PROFILES_ACTIVE=production
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:8080/api/nls/health"]
      interval: 30s
      timeout: 10s
      retries: 3
```

### 3. Log Configuration
```properties
# Logging configuration
logging.level.com.tip=INFO
logging.level.com.tip.service.NlsSecurityValidator=WARN
logging.pattern.console=%d{yyyy-MM-dd HH:mm:ss} - %msg%n
logging.pattern.file=%d{yyyy-MM-dd HH:mm:ss} [%thread] %-5level %logger{36} - %msg%n
logging.file.name=logs/smart-search.log
logging.file.max-size=10MB
logging.file.max-history=30
```

## Security Checklist

### Pre-Deployment Security
- [ ] Azure OpenAI API keys are securely stored
- [ ] Database credentials are encrypted
- [ ] SSL/TLS certificates are configured
- [ ] Security headers are enabled
- [ ] Rate limiting is configured
- [ ] Input validation is active
- [ ] SQL injection protection is enabled
- [ ] XSS protection is enabled
- [ ] All security tests pass

### Network Security
- [ ] Firewall rules are configured
- [ ] Database access is restricted
- [ ] API endpoints are secured
- [ ] CORS is properly configured
- [ ] Security scanning is complete

## Testing in Production

### 1. Smoke Tests
```bash
# Health check
curl https://your-domain.com/api/nls/health

# Basic query test
curl -X POST https://your-domain.com/api/nls/validate \
  -H "Content-Type: application/json" \
  -d '{"question":"Show me new NCs","moduleType":"NC"}'
```

### 2. Load Testing
Use tools like JMeter or k6 to test:
- Concurrent user capacity
- Response time under load
- Rate limiting effectiveness
- Memory and CPU usage

### 3. Security Testing
- Run penetration testing
- Verify SQL injection protection
- Test XSS prevention
- Validate rate limiting
- Check authentication/authorization

## Troubleshooting

### Common Issues

#### Azure OpenAI Connection Issues
```bash
# Test connection
curl -H "api-key: your-key" \
  "https://your-resource.openai.azure.com/openai/deployments/your-deployment/chat/completions?api-version=2023-05-15"
```

#### Database Connection Issues
```sql
-- Test database connectivity
SELECT 1 as test_connection;

-- Verify tables exist
SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES 
WHERE TABLE_NAME LIKE 'nls_%';
```

#### Application Startup Issues
Check logs for:
- Configuration validation errors
- Database migration issues
- Azure OpenAI connectivity
- Security validation setup

### Performance Tuning

#### Database Optimization
```sql
-- Update statistics
UPDATE STATISTICS nls_prompts;
UPDATE STATISTICS nls_history;
UPDATE STATISTICS nls_settings;

-- Check index usage
SELECT * FROM sys.dm_db_index_usage_stats 
WHERE object_id = OBJECT_ID('nls_history');
```

#### Application Tuning
```properties
# JVM tuning
-Xms512m -Xmx2g
-XX:+UseG1GC
-XX:MaxGCPauseMillis=200

# Connection pooling
spring.datasource.hikari.maximum-pool-size=20
spring.datasource.hikari.minimum-idle=5
spring.datasource.hikari.connection-timeout=30000
```

## Backup and Recovery

### Database Backup
```sql
-- Full backup
BACKUP DATABASE TIP_PROD 
TO DISK = 'C:\Backup\TIP_PROD_Full.bak'
WITH FORMAT, COMPRESSION;

-- Backup NLS tables specifically
SELECT * INTO nls_history_backup FROM nls_history;
SELECT * INTO nls_prompts_backup FROM nls_prompts;
SELECT * INTO nls_settings_backup FROM nls_settings;
```

### Application Backup
- Configuration files
- SSL certificates
- Application logs
- Deployment scripts

## Maintenance

### Regular Tasks
- Monitor application health
- Review security logs
- Update Azure OpenAI usage
- Clean old history records
- Update statistics
- Review performance metrics

### Monthly Tasks
- Security patch updates
- Certificate renewal check
- Backup verification
- Performance review
- Cost analysis

## Support and Escalation

### Log Locations
- Application: `/var/log/tip-smart-search/`
- Database: SQL Server error logs
- Web server: `/var/log/nginx/`

### Key Metrics to Monitor
- Response times
- Error rates
- Azure OpenAI token usage
- Database performance
- Security violations

### Emergency Contacts
- Database Administrator: [contact]
- Security Team: [contact]
- Azure Support: [contact]
- Application Team: [contact]

## Migration from Previous Versions

If upgrading from a previous version:
1. Backup current database
2. Run migration scripts
3. Update configuration files
4. Test in staging environment
5. Deploy with zero-downtime strategy
6. Verify functionality
7. Monitor for issues

---

**Deployment Checklist Complete**: Smart Search is ready for production use with comprehensive security, monitoring, and maintenance procedures.