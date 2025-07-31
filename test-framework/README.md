# TIP Integration Testing Framework

A comprehensive testing framework for the TIP QA system's concurrent user access and record locking functionality.

## Overview

This testing framework addresses the critical issue of multiple users overwriting each other's work when accessing Non-Conformance (NC) records simultaneously. It provides exhaustive testing for:

- Concurrent user access scenarios
- Record locking mechanisms
- WebSocket real-time notifications
- Redis pub/sub message delivery
- Database consistency and integrity
- Conflict resolution strategies
- Security and authorization
- Performance under load
- Browser compatibility
- Automated regression testing

## Architecture

The framework tests the proposed Redis-based pub/sub architecture for synchronizing record locks across multiple WebSocket servers:

```
Client Devices → Load Balancer → WebSocket Servers → Redis Pub/Sub → Database
```

## Test Categories

### 1. End-to-End Tests (`end-to-end/`)
- **Classic Concurrent Access Conflict**: Replicates the original NC overwrite issue
- **Multiple Tabs Same User**: Tests single user with multiple browser sessions
- **High Concurrency Access**: Simulates many users accessing records simultaneously
- **Cross-Module Interference**: Ensures modules don't interfere with each other

### 2. Load Testing (`load-testing/`)
- **Stress Testing**: Tests with increasing concurrency levels (1-200 users)
- **Endurance Testing**: Sustained load over extended periods (5+ minutes)
- **Burst Testing**: High-intensity short-duration tests (100+ users, 30 seconds)
- **Single Record Contention**: Maximum contention on a single record
- **Redis Pub/Sub Load**: Tests message broker under high load

### 3. WebSocket Testing (`websocket-testing/`)
- **Basic Connection**: Connection establishment and teardown
- **Record Lock Broadcasting**: Event propagation across connections
- **Connection Recovery**: Failover and reconnection scenarios
- **High Throughput**: Message delivery under load (1000+ messages)
- **Subscription Management**: Dynamic channel subscription/unsubscription
- **Authentication**: User validation and authorization

### 4. Redis Pub/Sub Testing (`redis-testing/`)
- **Basic Pub/Sub**: Fundamental publish/subscribe functionality
- **Record Lock Distribution**: Lock event propagation to WebSocket servers
- **Failover Testing**: Redis connection recovery scenarios
- **Multi-Channel Routing**: Module-specific message routing
- **Performance Load**: High-volume message delivery testing
- **Message Ordering**: Ensuring correct event sequence

### 5. Database Consistency (`database-testing/`)
- **Concurrent Updates**: Transaction isolation and consistency
- **Optimistic Concurrency**: Version-based conflict detection
- **Transaction Rollback**: Error recovery scenarios
- **Lock Timeout Cleanup**: Automatic lock expiration
- **Cross-Module Integrity**: Referential integrity across modules

### 6. Conflict Resolution (`conflict-resolution/`)
- **Simultaneous Edit Detection**: Real-time conflict identification
- **User Notification**: Alert mechanisms for conflicts
- **Data Merge Strategies**: Automatic conflict resolution
- **Escalation Procedures**: Human intervention workflows

### 7. Security Testing (`security-testing/`)
- **Authentication**: User credential validation
- **Authorization**: Role-based access control
- **Business Unit Isolation**: Cross-tenant data protection
- **Session Security**: WebSocket connection security

### 8. Performance Testing (`performance-testing/`)
- **Realistic User Load**: Production-like usage patterns
- **Resource Utilization**: CPU, memory, and network usage
- **Latency Measurements**: Response time analysis
- **Throughput Benchmarks**: Operations per second metrics

### 9. Browser Compatibility (`browser-compatibility/`)
- **WebSocket Support**: Cross-browser WebSocket compatibility
- **Performance Variation**: Browser-specific performance differences
- **Feature Detection**: Graceful degradation for unsupported features

### 10. Regression Testing (`regression-testing/`)
- **CI/CD Integration**: Automated testing for continuous integration
- **Smoke Tests**: Quick validation of core functionality
- **Full Regression**: Comprehensive testing before releases

## Configuration

Tests are configured via `config/test-config.json`:

```json
{
  "environments": {
    "development": {
      "baseUrl": "http://localhost:8080",
      "webSocketUrl": "ws://localhost:8080/websocket",
      "redisUrl": "redis://localhost:6379",
      "maxConcurrentUsers": 50
    }
  },
  "recordLock": {
    "lockTimeoutMs": 300000,
    "refreshIntervalMs": 30000,
    "redisChannel": "lock_record"
  },
  "performance": {
    "concurrencyLevels": [1, 5, 10, 25, 50, 100]
  }
}
```

## Usage

### Quick Start

```bash
# Install dependencies
npm install

# Build the framework
npm run build

# Run smoke tests (fast)
npm run test:smoke

# Run full production readiness tests
npm run test:production
```

### Individual Test Suites

```bash
# End-to-end concurrent access tests
npm run test:concurrent

# Load testing
npm run test:load

# WebSocket integration tests
npm run test:websocket

# Redis pub/sub tests
npm run test:redis

# Database consistency tests
npm run test:database

# Regression tests
npm run test:regression
```

### Development Mode

```bash
# Run with TypeScript directly
npm run dev

# Run specific test with environment
TEST_ENVIRONMENT=staging npm run test:concurrent
```

### Command Line Options

```bash
# Smoke tests (quick validation)
./run-tests.ts --smoke

# Production readiness tests (comprehensive)
./run-tests.ts --production

# Custom environment
TEST_ENVIRONMENT=staging ./run-tests.ts
```

## Test Results

The framework generates comprehensive reports including:

- **Pass/Fail Rates**: Overall and per-suite success metrics
- **Performance Metrics**: Throughput, latency, and resource usage
- **Conflict Detection**: Number of conflicts detected and resolved
- **Error Analysis**: Detailed error reporting and categorization
- **Recommendations**: Actionable insights for improvements

### Example Output

```
🚀 Starting Comprehensive Integration Testing Suite
==================================================

📋 Executing End-to-End Concurrent User Access Tests...
✅ End-to-End Tests: PASSED

⚡ Executing High-Concurrency Load Tests...
✅ Load Tests: PASSED

🌐 Executing WebSocket Integration Tests...
✅ WebSocket Tests: PASSED

📊 TEST EXECUTION SUMMARY
==========================
Total Test Suites: 10
Passed: 9
Failed: 1
Pass Rate: 90.00%
Total Duration: 125.43 seconds

🎉 OVERALL RESULT: SYSTEM READY FOR PRODUCTION
```

## Integration with TIP System

### Existing Code Integration

The framework integrates with existing TIP components:

- **RecordLock Interface**: Uses `code/client/src/sm_client/app/interfaces/RecordLock.interface.ts`
- **Record Lock Utils**: Extends `code/client/src/sm_client/app/utils/recordLockUtils.ts`
- **Module Patterns**: Follows TIP's Angular/TypeScript patterns
- **Business Logic**: Tests NC, Corrective Action, and Audit Process modules

### Architecture Compliance

Tests validate the proposed architecture:

- Redis pub/sub for cross-server synchronization
- WebSocket servers for real-time notifications
- Database consistency with optimistic locking
- Business unit isolation and security

## CI/CD Integration

### Jenkins Pipeline

```groovy
pipeline {
    agent any
    stages {
        stage('Build') {
            steps {
                sh 'npm install'
                sh 'npm run build'
            }
        }
        stage('Test') {
            steps {
                sh 'npm run test:smoke'
            }
        }
        stage('Integration Tests') {
            when { branch 'main' }
            steps {
                sh 'npm run test:production'
            }
        }
    }
    post {
        always {
            publishTestResults testResultsPattern: 'test-results.xml'
        }
    }
}
```

### GitHub Actions

```yaml
name: Integration Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run test:smoke
      - run: npm run test:production
        if: github.ref == 'refs/heads/main'
```

## Monitoring and Alerting

The framework supports integration with monitoring systems:

- **Metrics Export**: Prometheus-compatible metrics
- **Log Aggregation**: Structured logging for ELK stack
- **Alert Rules**: Configurable thresholds for failure rates
- **Dashboard Integration**: Grafana dashboard templates

## Best Practices

### Test Data Management

- Use isolated test records (ID ranges 10000+)
- Clean up test data after execution
- Avoid interference with production data

### Environment Separation

- Development: Local testing with mocked services
- Staging: Full stack testing with production-like data
- Production: Limited smoke tests only

### Performance Considerations

- Monitor resource usage during tests
- Scale test environments appropriately
- Use realistic data volumes

## Troubleshooting

### Common Issues

1. **WebSocket Connection Failures**
   - Check firewall settings
   - Verify WebSocket server is running
   - Validate authentication credentials

2. **Redis Connection Issues**
   - Ensure Redis server is accessible
   - Check network connectivity
   - Verify Redis configuration

3. **High Resource Usage**
   - Reduce concurrency levels
   - Increase test environment resources
   - Monitor memory and CPU usage

### Debug Mode

Enable debug logging:

```bash
DEBUG=tip:* npm run test:concurrent
```

### Log Analysis

Check test logs in `test-framework/reports/`:

- `test-report-{timestamp}.json`: Detailed test results
- `performance-metrics-{timestamp}.json`: Performance data
- `error-log-{timestamp}.log`: Error details

## Contributing

### Adding New Tests

1. Create test class extending `TestBase`
2. Implement test methods returning appropriate result types
3. Add to `TestOrchestrator` execution plan
4. Update documentation and configuration

### Code Standards

- Follow TypeScript strict mode
- Use async/await for all operations
- Implement proper error handling
- Add comprehensive logging
- Include cleanup in all tests

## License

MIT License - See LICENSE file for details.

## Support

For issues and questions:

- Create GitHub issues for bugs
- Use discussions for questions
- Follow TIP development guidelines
- Coordinate with architecture team for changes