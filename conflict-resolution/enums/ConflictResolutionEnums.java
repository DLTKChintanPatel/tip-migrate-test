package com.tiptech.tipqadatamodel.conflictresolution.enums;

/**
 * Enumerations for conflict resolution system
 */

public enum ConflictType {
    MODIFY_MODIFY,
    ADD_ADD,
    DELETE_DELETE,
    ADD_DELETE
}

public enum FieldType {
    STRING,
    INTEGER,
    DECIMAL,
    BOOLEAN,
    DATE,
    OBJECT,
    ARRAY
}

public enum ConflictSeverity {
    LOW,
    MEDIUM,
    HIGH,
    CRITICAL
}

public enum ConflictResolutionType {
    AUTOMATIC,
    MANUAL,
    ROLLBACK
}

public enum ConflictResolutionStatus {
    IN_PROGRESS,
    RESOLVED,
    PARTIALLY_RESOLVED,
    ROLLED_BACK,
    ERROR
}

public enum ResolutionPreferenceType {
    TAKE_LATEST,
    TAKE_FIRST,
    TAKE_LONGEST,
    TAKE_NUMERIC_MAX,
    TAKE_NUMERIC_MIN,
    CONCATENATE,
    MANUAL_REVIEW
}

public enum ResolutionDecisionType {
    TAKE_FIRST,
    TAKE_LATEST,
    TAKE_LONGEST,
    TAKE_NUMERIC_MAX,
    TAKE_NUMERIC_MIN,
    CONCATENATE,
    MANUAL_SELECT,
    CUSTOM_VALUE
}

public enum MergeAction {
    TAKE_USER,
    TAKE_OTHER,
    TAKE_BASE,
    MERGE_VALUES,
    CONFLICT
}

public enum RollbackType {
    FULL,
    SELECTIVE,
    POINT_IN_TIME
}

public enum RollbackStatus {
    INITIATED,
    PENDING_APPROVAL,
    IN_PROGRESS,
    COMPLETED,
    FAILED,
    CANCELLED,
    PREVIEW
}

public enum RollbackSeverity {
    LOW,
    MEDIUM,
    HIGH
}

public enum ConflictHistoryEventType {
    CONFLICT_DETECTED,
    AUTOMATIC_RESOLUTION,
    USER_DECISION,
    RESOLUTION_COMPLETED,
    ROLLBACK,
    ERROR
}

public enum WorkflowStepType {
    CONFLICT_OVERVIEW,
    FIELD_RESOLUTION,
    IMPACT_REVIEW,
    CONFIRMATION
}

public enum WorkflowSessionStatus {
    ACTIVE,
    COMPLETED,
    CANCELLED,
    ERROR
}

public enum LockEventType {
    ACQUIRED,
    RELEASED,
    FORCE_RELEASED,
    EXTENDED,
    HEARTBEAT
}

public enum RiskLevel {
    LOW,
    MEDIUM,
    HIGH
}

public enum ConflictResolutionStrategy {
    AUTOMATIC_PREFERRED,
    MANUAL_PREFERRED,
    CONSERVATIVE,
    AGGRESSIVE
}