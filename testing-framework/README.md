# TIP Integration Testing Framework

## Overview

This comprehensive integration testing framework validates multi-user concurrency scenarios, lock conflict resolution, and system reliability under load for the TIP (Technology Integration Platform) system. It specifically addresses the core problem where multiple users accessing the same NC (Non-Conformance) record simultaneously can result in data overwrites and lost updates.

## Problem Statement

**Original Issue**: Multiple users viewing and updating the same NC record at the same time results in data overwrites:

1. User 1 opens an NC, enters identification info, saves to advance to Discrepancy phase, then reopens and keeps it open
2. User 2 opens the same NC in Discrepancy phase, enters discrepancy info, and saves
3. User 1 exits and saves their screen (which doesn't show User 2's updates)
4. **Result**: User 2's updates are completely overwritten by User 1's save

This framework provides comprehensive testing to ensure the implemented WebSocket + Redis Pub/Sub solution properly prevents these overwrites.

## Framework Architecture

### Core Components

1. **Concurrent User Simulation** (`concurrent-users/`)
   - Multi-user access simulation
   - Lock conflict detection testing
   - Real-time conflict resolution validation

2. **Load Testing Suite** (`load-testing/`)
   - High-volume concurrent operations
   - Performance under sustained load
   - System resource utilization monitoring

3. **Data Integrity Validation** (`data-integrity/`)
   - ACID compliance testing
   - Optimistic locking validation
   - Checksum and audit trail verification

4. **Regression Testing** (`regression/`)
   - Original NC overwrite scenario testing
   - Multi-session same-user scenarios
   - Redis Pub/Sub synchronization validation
   - Edge case and error condition testing

### Technology Stack

- **Backend**: Java 17, Spring Boot 3.2, Spring WebSocket, Spring Data JPA
- **Testing**: JUnit 5, Mockito, Spring Test
- **Database**: H2 (embedded for testing), with Oracle/SQL Server support
- **Message Broker**: Embedded Redis for testing
- **Build**: Maven 3.9+
- **Reporting**: JaCoCo code coverage, Surefire/Failsafe reports

## Quick Start

### Prerequisites

- Java 17 or higher
- Maven 3.6+
- Git

### Installation

```bash
# Clone or navigate to the testing framework directory
cd testing-framework

# Install dependencies
mvn clean compile test-compile

# Run all integration tests
./run-tests.sh all
```

### Running Specific Test Suites

```bash
# Run concurrent user simulation tests
./run-tests.sh concurrent --concurrent-users 25

# Run load testing (high resource usage)
./run-tests.sh load --load-users 50 --duration 10

# Run data integrity validation
./run-tests.sh integrity

# Run regression tests (validates original problem scenarios)
./run-tests.sh regression

# Clean up test environment
./run-tests.sh clean
```

## Test Configuration

Test configurations are managed in `integration-tests/config/test-config.json`:

```json
{
  "concurrencyConfig": {
    "maxConcurrentUsers": 50,
    "testDurationMinutes": 10,
    "ncRecordIds": [1001, 1002, 1003, 1004, 1005]
  },
  "loadTestConfig": {
    "targetRPS": 100,
    "maxResponseTime": 2000,
    "errorThreshold": 0.01
  },
  "lockTestConfig": {
    "lockTimeoutSeconds": 30,
    "maxLockRetries": 3,
    "redisFailoverTest": true
  }
}
```

## Key Test Scenarios

### 1. Original NC Overwrite Scenario (Regression)

**Test**: `RegressionTestSuite.testOriginalNCOverwriteScenario()`

Reproduces the exact problem scenario:
- User 1 opens NC, enters identification, advances to discrepancy, reopens
- User 2 opens same NC, enters discrepancy data, saves
- User 1 attempts final save
- **Expected**: Conflict detected, User 2 data preserved

### 2. Multi-User Concurrent Access

**Test**: `ConcurrentUserSimulationTest.testConcurrentNCAccess()`

- 5+ users simultaneously access same NC record
- Tests lock acquisition, conflict detection, proper sequencing
- Validates WebSocket real-time notifications

### 3. WebSocket Server Failover

**Test**: `ConcurrentUserSimulationTest.testWebSocketServerFailover()`

- Multiple WebSocket servers with Redis Pub/Sub
- Tests lock synchronization across servers
- Validates failover scenarios and message propagation

### 4. Data Integrity Under Concurrency

**Test**: `DataIntegrityValidationTest.testACIDPropertiesUnderConcurrency()`

- ACID compliance validation
- Optimistic locking mechanism testing
- Checksum validation and audit trail integrity

### 5. Load Testing

**Test**: `LoadTestSuite.testHighVolumeLockOperations()`

- 100+ RPS sustained load
- Performance thresholds validation
- Resource utilization monitoring

## Performance Thresholds

The framework validates these performance criteria:

- **Success Rate**: ≥ 99%
- **Average Response Time**: ≤ 2000ms
- **P95 Response Time**: ≤ 3000ms
- **Error Rate**: ≤ 1%
- **Lock Conflict Resolution**: < 500ms

## Test Reports

After running tests, reports are generated in the `reports/` directory:

- **Coverage Report**: `reports/coverage/index.html`
- **Test Results**: `reports/surefire-reports/`
- **Integration Results**: `reports/failsafe-reports/`

### Sample Test Output

```
=== Concurrent Access Test Results ===
Successful saves: 1
Lock conflicts: 4
User actions: {user_0=SUCCESS, user_1=LOCK_CONFLICT, user_2=LOCK_CONFLICT, user_3=LOCK_CONFLICT, user_4=LOCK_CONFLICT}

=== Original NC Overwrite Regression Test Results ===
User results: {user1_step1=SUCCESS, user1_reopen=SUCCESS, user2_save=SUCCESS, user1_final=CONFLICT_DETECTED}
Final data: {user2_data=User 2 discrepancy data - important changes}
✅ SUCCESS: Conflict detected - User 1 save rejected
```

## Maven Profiles

Different test profiles for various scenarios:

```bash
# Integration tests only
mvn clean verify -Pintegration-tests

# Load testing profile
mvn clean verify -Pload-tests

# Regression testing profile
mvn clean verify -Pregression-tests
```

## Continuous Integration

The framework integrates with CI/CD pipelines:

```yaml
# Example GitHub Actions
- name: Run Integration Tests
  run: |
    cd testing-framework
    ./run-tests.sh all
    
- name: Run Regression Tests
  run: |
    cd testing-framework
    ./run-tests.sh regression
```

## Troubleshooting

### Common Issues

1. **Port Conflicts**: Ensure ports 8080, 6379 are available or use embedded services
2. **Memory Issues**: Increase JVM heap for load tests: `-Xmx2g`
3. **Test Timeouts**: Adjust timeout values in test configuration
4. **Lock Cleanup**: Run `./run-tests.sh clean` between test runs

### Debug Mode

Enable debug logging:

```bash
export MAVEN_OPTS="-Dtest.debug=true -Dlogging.level.com.tiptech.integrationtest=DEBUG"
./run-tests.sh concurrent
```

## Extending the Framework

### Adding New Test Scenarios

1. Create test class in appropriate package
2. Use `@SpringJUnitConfig(IntegrationTestConfiguration.class)`
3. Inject `TestDataHelper`, `WebSocketTestClient` utilities
4. Follow existing naming conventions

### Custom Test Utilities

Extend the utility classes:
- `WebSocketTestClient`: WebSocket simulation
- `TestDataHelper`: Database operations
- `PerformanceMetrics`: Metrics collection
- `DatabaseValidator`: Data integrity validation

## Security Considerations

- Uses test-specific database (H2 in-memory)
- Embedded Redis instance isolated from production
- No production data accessed during testing
- Test credentials are hardcoded and non-sensitive

## Contributing

1. Follow existing code structure and naming conventions
2. Add comprehensive test coverage for new features
3. Update documentation for new test scenarios
4. Ensure all tests pass before submitting changes

## License

Internal TIP project - see main project license.