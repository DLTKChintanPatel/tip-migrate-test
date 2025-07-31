# NC Conflict Resolution System

A comprehensive conflict resolution system for Non-Conformance (NC) data conflicts in the TIP Quality Assurance system.

## Overview

This system addresses the critical issue where multiple users editing the same NC record simultaneously can overwrite each other's changes. The solution implements sophisticated conflict detection, resolution algorithms, and prevention mechanisms using Redis pub/sub for multi-server synchronization.

## Architecture

The conflict resolution system follows a modular architecture with the following core components:

### Core Components

1. **ConflictResolutionEngine** - Main orchestrator for conflict resolution workflows
2. **ConflictDetector** - Field-level conflict detection with smart comparison algorithms
3. **ThreeWayMergeAlgorithm** - Advanced merge algorithms for different data types
4. **OptimisticLockManager** - Multi-server locking with Redis pub/sub synchronization
5. **ConflictHistoryTracker** - Complete audit trail and history tracking
6. **UserPreferenceManager** - User-configurable resolution preferences
7. **ConflictRollbackManager** - Comprehensive rollback capabilities
8. **ManualConflictResolutionWorkflow** - Step-by-step manual resolution UI

### Supporting Components

- **NCValidationIntegration** - Integration with existing NC validation rules
- **ConflictResolutionTestFramework** - Comprehensive testing suite
- **Data Transfer Objects (DTOs)** - Type-safe data structures
- **Enumerations** - System-wide constants and types

## Key Features

### 🔍 Conflict Detection
- Field-level conflict detection
- Smart data type comparison (case-insensitive strings, numeric tolerance, date precision)
- Conflict severity classification
- Multi-version conflict analysis

### 🔄 Three-Way Merge Algorithms
- String concatenation strategies
- Numeric min/max selection
- Date latest/earliest selection
- Boolean logical operations
- Custom field-specific merge rules

### 🎯 Automatic Resolution
- User preference-based automatic resolution
- Field type-specific resolution strategies
- Conflict type-based rules
- Role-based preferences inheritance

### 👥 Manual Resolution Workflow
- Step-by-step wizard interface
- Field comparison and selection
- Impact analysis and warnings
- Resolution templates
- User decision validation

### 🔒 Optimistic Locking
- Multi-server synchronization via Redis pub/sub
- Session-based lock management
- Heartbeat mechanism for active sessions
- Lock expiration and cleanup
- Conflict prevention alerts

### 📋 History & Audit
- Complete conflict resolution audit trail
- User decision tracking
- Performance metrics and analytics
- Compliance reporting
- Rollback data preservation

### ↩️ Rollback Mechanisms
- Full conflict resolution rollback
- Selective field rollback
- Point-in-time rollback
- Rollback impact analysis
- Approval workflow for critical rollbacks

### ✅ Validation Integration
- Pre-resolution conflict data validation
- Post-resolution merged data validation
- Business rule enforcement
- Cross-field constraint validation
- Workflow state validation

## Usage Examples

### Basic Conflict Resolution

```java
// Create conflict context
ConflictContext context = new ConflictContext(
    "NC001", "user1", baseVersion, conflictingVersions
);

// Resolve conflicts
ConflictResolutionEngine engine = new ConflictResolutionEngine();
ConflictResolutionResult result = engine.resolveConflict(context);

if (result.isFullyResolved()) {
    // Apply resolved data
    Map<String, Object> mergedData = result.getMergedData();
} else {
    // Handle manual resolution
    String sessionId = result.getSessionId();
    // Continue with manual workflow...
}
```

### Manual Resolution Workflow

```java
// Start manual workflow
ManualConflictResolutionWorkflow workflow = new ManualConflictResolutionWorkflow(
    resolutionEngine, historyTracker, preferenceManager
);

WorkflowResponse response = workflow.startManualResolution(sessionId, userId);

// Process user decisions
Map<String, FieldResolutionDecision> decisions = new HashMap<>();
decisions.put("NC_SUMMARY", new FieldResolutionDecision(
    ResolutionDecisionType.CONCATENATE, "Combined summary", true
));

WorkflowResponse finalResponse = workflow.processStepInput(
    response.getWorkflowId(), new WorkflowStepInput(decisions)
);
```

### Optimistic Locking

```java
OptimisticLockManager lockManager = new OptimisticLockManager();

// Acquire lock before editing
LockResult lockResult = lockManager.acquireLock("NC001", "user1", "session1");

if (lockResult.isSuccess()) {
    // Edit NC data...
    
    // Release lock when done
    lockManager.releaseLock("NC001", "user1", "session1");
} else {
    // Handle lock conflict
    LockInfo existingLock = lockResult.getExistingLock();
    // Notify user of conflict...
}
```

### User Preferences

```java
UserPreferenceManager preferenceManager = new UserPreferenceManager();

// Save user preference
preferenceManager.saveUserPreference(
    "user1", "NC_SUMMARY", ConflictType.MODIFY_MODIFY,
    ResolutionPreferenceType.CONCATENATE, true
);

// Get preference
ResolutionPreference preference = preferenceManager.getUserPreference(
    "user1", "NC_SUMMARY", ConflictType.MODIFY_MODIFY
);
```

## Configuration

### Redis Configuration

```properties
redis.host=localhost
redis.port=6379
redis.channel.lock=lock_record
```

### Field Merge Strategies

The system supports configurable merge strategies per field:

```java
// Custom merge strategy for NC_PRIORITY
fieldStrategies.put("NC_PRIORITY", new PriorityMergeStrategy());

// String concatenation for descriptions
fieldStrategies.put("NC_SUMMARY", new StringConcatenationStrategy());

// Numeric maximum for quantities
fieldStrategies.put("NC_QTY_NC", new NumericMaxStrategy());
```

## Testing

The system includes a comprehensive testing framework:

```java
ConflictResolutionTestFramework testFramework = new ConflictResolutionTestFramework();

// Run full test suite
TestSuiteResult results = testFramework.runFullTestSuite();

// Run specific test categories
TestResult unitTests = testFramework.runUnitTests();
TestResult performanceTests = testFramework.runPerformanceTests();
TestResult concurrencyTests = testFramework.runConcurrencyTests();
```

## Integration Points

### Database Integration
- Integrates with existing NonconformanceDAO
- Extends NONCONFORM and NONCONFORM_HIST tables
- Compatible with existing NC data model

### Validation Integration
- Integrates with existing NC validation pipeline
- Supports custom validation rules
- Maintains data integrity constraints

### UI Integration
- Provides REST API endpoints for UI integration
- Supports real-time conflict notifications
- Compatible with existing TIP web interface

### Audit Integration
- Extends existing audit trails
- Compatible with compliance requirements
- Provides detailed conflict resolution reporting

## Performance Considerations

### Scalability
- Redis pub/sub for multi-server scaling
- Concurrent conflict resolution support
- Optimized database queries
- Memory-efficient conflict detection

### Monitoring
- Comprehensive logging with Log4j2
- Performance metrics collection
- Memory usage monitoring
- Resolution time benchmarks

## Security

### Access Control
- User-based conflict resolution permissions
- Role-based preference inheritance
- Secure session management
- Audit trail integrity

### Data Protection
- Conflict data encryption in Redis
- Secure rollback data storage
- Privacy-compliant audit trails
- Data retention policies

## Future Enhancements

### Planned Features
- Machine learning-based conflict prediction
- Advanced conflict resolution templates
- Real-time collaboration features
- Mobile conflict resolution interface
- Integration with external quality systems

### Performance Optimizations
- Advanced caching strategies
- Bulk conflict resolution
- Predictive conflict detection
- Optimized merge algorithms

## Support and Maintenance

### Monitoring
- Built-in health checks
- Performance dashboards
- Error alerting
- Capacity planning metrics

### Troubleshooting
- Comprehensive logging
- Debug modes
- Conflict simulation tools
- Performance profiling

This conflict resolution system provides a robust, scalable solution for managing NC data conflicts while maintaining data integrity, user productivity, and system performance.