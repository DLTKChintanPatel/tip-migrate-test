# Integration Testing Framework for Multi-User Concurrency

## Overview
This framework provides comprehensive testing capabilities for validating multi-user concurrency scenarios, lock conflict resolution, and system reliability under load in the TIP system.

## Framework Architecture

### Core Components
1. **Concurrent User Simulation** - Simulates multiple users accessing the same NC records
2. **Lock Conflict Resolution Testing** - Tests WebSocket-based record locking with Redis Pub/Sub
3. **Load Testing Suite** - Performance testing under concurrent access scenarios
4. **Data Integrity Validation** - Ensures data consistency across concurrent operations
5. **Regression Testing** - Automated tests for preventing future lock-related issues

### Technology Integration
- **Backend Testing**: Java with Spring Test framework, JUnit 5, Mockito
- **Frontend Testing**: Angular testing utilities, Jasmine, Karma
- **WebSocket Testing**: StompJS client simulation for real-time communication
- **Database Testing**: Transaction isolation testing for Oracle/SQL Server
- **Redis Testing**: Pub/Sub message validation and timing tests

## Directory Structure
```
testing-framework/
├── integration-tests/
│   ├── config/                    # Test configurations and environment setup
│   ├── concurrent-users/          # Multi-user simulation tests
│   ├── load-testing/             # Performance and load tests
│   ├── data-integrity/           # Data consistency validation tests
│   └── regression/               # Regression test suites
├── utils/                        # Test utilities and helpers
└── reports/                      # Test execution reports and results
```

## Key Testing Scenarios

### 1. Multi-User NC Access Scenario
- User 1 opens NC in Identification phase
- User 2 opens same NC in Discrepancy phase
- Both users attempt to save simultaneously
- Validates proper lock handling and conflict resolution

### 2. WebSocket Lock Synchronization
- Tests Redis Pub/Sub messaging across multiple WebSocket servers
- Validates lock/unlock event propagation
- Tests failure scenarios (Redis unavailable, network partitions)

### 3. Data Integrity Under Concurrency
- Validates ACID properties under concurrent access
- Tests optimistic locking mechanisms
- Ensures no data loss during concurrent updates

## Test Execution
Tests can be executed individually or as complete suites:
- `npm run test:integration` - Run all integration tests
- `npm run test:concurrent` - Run concurrent user tests
- `npm run test:load` - Run load testing suite
- `npm run test:regression` - Run regression tests

## Reporting
- Real-time test execution monitoring
- Detailed performance metrics
- Concurrency conflict analysis
- Data integrity validation reports