# TIP QA System - Deployment Configuration

This repository contains comprehensive deployment configurations for the TIP QA system, designed to solve record locking issues across multiple WebSocket servers using Redis Pub/Sub coordination.

## 🏗️ Architecture Overview

The deployment architecture supports:

- **Multi-tier Application**: Angular frontend, Java Spring Boot backend, WebSocket servers
- **Record Locking Solution**: Redis Pub/Sub broker for WebSocket coordination across multiple servers
- **Scalable Infrastructure**: Kubernetes with auto-scaling capabilities
- **High Availability**: Redis cluster, database replication, load balancing
- **Zero-Downtime Deployments**: Blue-green deployment strategies
- **Comprehensive Monitoring**: Prometheus, Grafana, Loki logging stack
- **Disaster Recovery**: Automated backups and recovery procedures

## 📁 Directory Structure

```
deployment/
├── docker/                     # Docker configurations
│   ├── backend.Dockerfile      # Java Spring Boot backend
│   ├── websocket-server.Dockerfile # WebSocket server for record locking
│   ├── frontend.Dockerfile     # Angular frontend
│   └── docker-compose.yml      # Local development stack
├── kubernetes/                 # Kubernetes manifests
│   ├── namespace.yaml          # Namespace and network policies
│   ├── configmaps.yaml         # Application configurations
│   ├── secrets.yaml            # Sensitive data (template)
│   ├── database.yaml           # PostgreSQL deployment
│   ├── redis-cluster.yaml      # Redis cluster for WebSocket coordination
│   ├── backend-service.yaml    # Backend application deployment
│   ├── websocket-service.yaml  # WebSocket servers deployment
│   └── frontend-service.yaml   # Frontend and ingress configuration
├── config/                     # Environment-specific configurations
│   ├── environments/           # Per-environment settings
│   │   ├── development.yaml
│   │   ├── staging.yaml
│   │   └── production.yaml
│   └── kustomization.yaml      # Kustomize configuration
├── database/                   # Database configurations
│   ├── migrations/             # Database migration scripts
│   ├── migration-job.yaml      # Kubernetes migration job
│   └── flyway.conf            # Flyway configuration
├── monitoring/                 # Monitoring and observability
│   ├── prometheus.yaml         # Prometheus configuration
│   ├── grafana.yaml           # Grafana dashboards
│   ├── loki.yaml              # Log aggregation
│   ├── alert-rules.yaml       # Alerting rules
│   ├── health-checks.yaml     # Health monitoring
│   └── dashboards/            # Grafana dashboard definitions
├── strategies/                 # Deployment strategies
│   ├── blue-green-deployment.yaml # Blue-green configurations
│   ├── blue-green-switch.sh   # Blue-green automation script
│   ├── disaster-recovery.yaml # Backup and recovery configs
│   └── disaster-recovery.sh   # Recovery automation script
├── cicd/                      # CI/CD pipeline configurations
│   ├── github-actions.yml     # GitHub Actions workflow
│   ├── jenkins-pipeline.groovy # Jenkins pipeline
│   └── gitlab-ci.yml          # GitLab CI configuration
├── scripts/                   # Utility scripts
│   └── deploy.sh              # Main deployment script
└── README.md                  # This file
```

## 🚀 Quick Start

### Prerequisites

- Kubernetes cluster (1.25+)
- kubectl configured
- Docker registry access
- Helm 3.x (optional)

### 1. Local Development

```bash
# Start the complete stack locally
cd deployment/docker
docker-compose up -d

# Access services
# Frontend: http://localhost:80
# Backend API: http://localhost:8080
# WebSocket: http://localhost:8081
# Grafana: http://localhost:3000 (admin/admin)
```

### 2. Kubernetes Deployment

```bash
# Quick deployment to development
./deployment/scripts/deploy.sh -e development -t latest

# Production deployment with backup
./deployment/scripts/deploy.sh -e production -s blue-green -t v1.2.3 -b

# Dry run to staging
./deployment/scripts/deploy.sh -e staging -s canary -t v1.2.3 -d
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `ENVIRONMENT` | Target environment | `development` |
| `STRATEGY` | Deployment strategy | `rolling` |
| `IMAGE_TAG` | Docker image tag | `latest` |
| `NAMESPACE` | Kubernetes namespace | `tipqa-{env}` |
| `KUBECONFIG` | Kubernetes config file | `~/.kube/config` |

### Secrets Management

Create the following secrets in your Kubernetes cluster:

```bash
# Database credentials
kubectl create secret generic tipqa-database-secret \
  --from-literal=username=tipqa_user \
  --from-literal=password=secure_password \
  -n tipqa

# Redis credentials
kubectl create secret generic tipqa-redis-secret \
  --from-literal=redis-password=redis_secure_password \
  -n tipqa

# Application secrets
kubectl create secret generic tipqa-app-secret \
  --from-literal=jwt-secret=your_jwt_secret \
  --from-literal=encryption-key=your_encryption_key \
  -n tipqa
```

## 🎯 Record Locking Solution

The deployment addresses the original issue of record overwrites when multiple users access the same Non-Conformance (NC) records:

### Problem Solved
- **Issue**: Multiple users editing same NC record simultaneously causes data loss
- **Solution**: WebSocket-based record locking with Redis Pub/Sub coordination
- **Architecture**: Multiple WebSocket servers coordinated via Redis cluster

### Implementation
- **WebSocket Servers**: 3+ instances with session affinity
- **Redis Cluster**: 3-node cluster for high availability
- **Lock Coordination**: Pub/Sub on `lock_record` channel
- **Timeout Management**: Configurable lock timeouts with cleanup
- **Conflict Resolution**: Real-time notifications to prevent overwrites

## 📊 Monitoring

### Grafana Dashboards

Access monitoring at `http://grafana.your-domain.com`:

- **System Overview**: Overall health metrics
- **Application Performance**: Response times, throughput
- **WebSocket Metrics**: Active connections, record locks
- **Infrastructure**: CPU, memory, disk usage
- **Database**: Connection pools, query performance
- **Redis**: Cluster health, memory usage

### Alerting

Configured alerts for:
- Service downtime
- High error rates
- Resource exhaustion
- Record lock contention
- Database connectivity issues

## 🔄 Deployment Strategies

### Rolling Update (Default)
- Gradual replacement of pods
- Zero downtime for stateless services
- Suitable for development/staging

### Blue-Green
- Complete environment switch
- Zero downtime
- Instant rollback capability
- Recommended for production

```bash
# Deploy new version to green environment
./deployment/strategies/blue-green-switch.sh deploy v1.2.3

# Check status
./deployment/strategies/blue-green-switch.sh status

# Rollback if needed
./deployment/strategies/blue-green-switch.sh rollback
```

### Canary
- Gradual traffic shifting
- Risk mitigation
- A/B testing capabilities

## 🛡️ Disaster Recovery

### Automated Backups

- **Database**: Daily PostgreSQL backups
- **Redis**: Daily cluster snapshots  
- **Configuration**: Kubernetes resource backups
- **Retention**: 30 days (configurable)

### Recovery Procedures

```bash
# Full system backup
./deployment/strategies/disaster-recovery.sh backup full

# Database restore
./deployment/strategies/disaster-recovery.sh restore database backup_file.sql

# System status
./deployment/strategies/disaster-recovery.sh status

# Enable maintenance mode
./deployment/strategies/disaster-recovery.sh maintenance enable
```

## 🔨 CI/CD Integration

### GitHub Actions

The pipeline includes:
- **Security scanning** (Trivy, SonarCloud)
- **Multi-stage builds** (Backend, Frontend, Database)
- **Integration testing** with Docker Compose
- **Multi-environment deployments** (Dev → Staging → Prod)
- **Automated rollbacks** on failure

### Jenkins Pipeline

Features:
- **Quality gates** with SonarQube
- **Parallel execution** for faster builds
- **Blue-green deployments** to production
- **Slack notifications** for deployment status
- **Approval workflows** for production

## 🏥 Health Checks

### Application Health

- **Liveness Probes**: Restart unhealthy containers
- **Readiness Probes**: Route traffic only to ready pods
- **Startup Probes**: Handle slow-starting applications

### Deep Health Checks

- **Database Connectivity**: Connection and query tests
- **Redis Cluster**: Node availability and performance
- **WebSocket Functionality**: Connection and message handling
- **Record Locking**: Lock/unlock operations
- **Business Logic**: End-to-end functionality tests

## 🔧 Troubleshooting

### Common Issues

#### WebSocket Connection Issues
```bash
# Check WebSocket pod logs
kubectl logs -l app=tipqa-websocket -n tipqa

# Verify Redis connectivity
kubectl exec -n tipqa redis-cluster-0 -- redis-cli cluster info

# Test record locking
kubectl exec -n tipqa deployment/tipqa-websocket -- \
  curl http://localhost:8081/ws/health
```

#### Database Connection Problems
```bash
# Check database status
kubectl exec -n tipqa deployment/postgres -- pg_isready

# View connection pool metrics
kubectl exec -n tipqa deployment/tipqa-backend -- \
  curl http://localhost:8080/actuator/metrics/hikaricp.connections.active
```

#### Deployment Failures
```bash
# Check pod status
kubectl get pods -n tipqa -o wide

# View deployment events
kubectl describe deployment tipqa-backend -n tipqa

# Check resource usage
kubectl top pods -n tipqa
```

### Log Analysis

```bash
# Backend application logs
kubectl logs -l app=tipqa-backend -n tipqa --tail=100

# WebSocket server logs
kubectl logs -l app=tipqa-websocket -n tipqa --tail=100

# Database logs
kubectl logs -l app=postgres -n tipqa --tail=100

# Redis cluster logs
kubectl logs -l app=redis-cluster -n tipqa --tail=100
```

## 📈 Scaling

### Horizontal Pod Autoscaling

Configured for:
- **Backend**: CPU > 70%, Memory > 80%
- **WebSocket**: CPU > 60%, Memory > 70%
- **Frontend**: CPU > 80%, Memory > 80%

### Manual Scaling

```bash
# Scale backend services
kubectl scale deployment tipqa-backend --replicas=5 -n tipqa

# Scale WebSocket servers
kubectl scale deployment tipqa-websocket --replicas=6 -n tipqa

# Scale Redis cluster (StatefulSet)
kubectl scale statefulset redis-cluster --replicas=5 -n tipqa
```

## 🔐 Security

### Network Policies

- Pod-to-pod communication restrictions
- Ingress/egress traffic controls
- Namespace isolation

### RBAC

- Service accounts with minimal permissions
- Role-based access controls
- Secret access restrictions

### Image Security

- Regular vulnerability scanning
- Distroless base images where possible
- Non-root container execution

## 📚 Additional Resources

- [Kubernetes Documentation](https://kubernetes.io/docs/)
- [Redis Cluster Tutorial](https://redis.io/topics/cluster-tutorial)
- [Spring Boot Kubernetes Guide](https://spring.io/guides/gs/spring-boot-kubernetes/)
- [WebSocket Best Practices](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API)

## 🤝 Contributing

1. Follow existing patterns and conventions
2. Test changes in development environment
3. Update documentation for any new features
4. Ensure security best practices
5. Verify monitoring and alerting works

## 📞 Support

For deployment issues:
- Check logs using kubectl commands above
- Review Grafana dashboards for metrics
- Consult disaster recovery runbook
- Contact infrastructure team for cluster issues

---

**Note**: This deployment configuration is specifically designed to solve the record locking synchronization issue in TIP QA system across multiple WebSocket servers using Redis Pub/Sub coordination.