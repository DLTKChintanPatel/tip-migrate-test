// LINT_TAG OPTIMISTIC_LOCK_EXCEPTION_2407204
package com.tiptech.tipqaservices.error;

import java.util.Date;

/**
 * Exception thrown when optimistic locking detects a concurrent modification conflict.
 *
 * This occurs when a record's VERSION has changed since it was loaded, indicating
 * another user has saved changes in the meantime.
 *
 * <h3>Usage Pattern:</h3>
 * <pre>
 * // In DAO layer:
 * int rowsUpdated = query.executeUpdate();
 * if (rowsUpdated == 0) {
 *     throw new OptimisticLockException("Record modified by another user");
 * }
 *
 * // In Service layer:
 * try {
 *     dao.updateRecord(record);
 * } catch (OptimisticLockException e) {
 *     throw new OptimisticLockException(
 *         "Conflict detected",
 *         record.getVersion(),    // Expected version
 *         currentVersion,          // Current version from DB
 *         "NC",                    // Module code
 *         record.getId()           // Record ID
 *     );
 * }
 *
 * // In Controller layer:
 * catch (OptimisticLockException e) {
 *     return ResponseEntity.status(HttpStatus.CONFLICT)
 *                          .body(errorResponse);
 * }
 * </pre>
 *
 * @author TIP Development Team
 * @since Issue 2407204 - Multi-User Concurrent Editing Fix
 * @see com.tiptech.tipqadatamodel.domain package for @Version annotated entities
 */
public class OptimisticLockException extends RuntimeException {

    private static final long serialVersionUID = 1L;

    /**
     * The version number the user had when they loaded the record
     */
    private Long expectedVersion;

    /**
     * The current version number in the database
     */
    private Long currentVersion;

    /**
     * The type of record (e.g., "NC", "CA", "IP")
     */
    private String recordType;

    /**
     * The unique identifier of the record (e.g., NCSN, CASN)
     */
    private Long recordId;

    /**
     * Timestamp when the conflict was detected
     */
    private Date conflictTimestamp;

    /**
     * User who currently holds the newer version (if known)
     */
    private String lastModifiedBy;

    /**
     * Simple constructor with just a message.
     * Use this when version details are not available.
     *
     * @param message Description of the conflict
     */
    public OptimisticLockException(String message) {
        super(message);
        this.conflictTimestamp = new Date();
    }

    /**
     * Constructor with message and cause.
     * Use this when wrapping another exception.
     *
     * @param message Description of the conflict
     * @param cause The underlying exception
     */
    public OptimisticLockException(String message, Throwable cause) {
        super(message, cause);
        this.conflictTimestamp = new Date();
    }

    /**
     * Full constructor with all version details.
     * Use this in the Service layer to provide complete context.
     *
     * @param message Description of the conflict
     * @param expectedVersion The version the user had (stale)
     * @param currentVersion The current version in database (latest)
     * @param recordType Module code (NC, CA, IP, etc.)
     * @param recordId Record identifier (NCSN, CASN, etc.)
     */
    public OptimisticLockException(String message,
                                   Long expectedVersion,
                                   Long currentVersion,
                                   String recordType,
                                   Long recordId) {
        super(message);
        this.expectedVersion = expectedVersion;
        this.currentVersion = currentVersion;
        this.recordType = recordType;
        this.recordId = recordId;
        this.conflictTimestamp = new Date();
    }

    /**
     * Full constructor including last modified user.
     *
     * @param message Description of the conflict
     * @param expectedVersion The version the user had
     * @param currentVersion The current version in database
     * @param recordType Module code
     * @param recordId Record identifier
     * @param lastModifiedBy User who last modified the record
     */
    public OptimisticLockException(String message,
                                   Long expectedVersion,
                                   Long currentVersion,
                                   String recordType,
                                   Long recordId,
                                   String lastModifiedBy) {
        super(message);
        this.expectedVersion = expectedVersion;
        this.currentVersion = currentVersion;
        this.recordType = recordType;
        this.recordId = recordId;
        this.lastModifiedBy = lastModifiedBy;
        this.conflictTimestamp = new Date();
    }

    /**
     * Generates a detailed, user-friendly error message.
     * This message is suitable for display to end users.
     *
     * @return Formatted error message with version details
     */
    public String getDetailedMessage() {
        StringBuilder msg = new StringBuilder();

        if (recordType != null && recordId != null) {
            msg.append("This ").append(recordType).append(" record (ID: ")
               .append(recordId).append(") was modified by another user while you were editing.\n\n");

            if (expectedVersion != null && currentVersion != null) {
                msg.append("Your version: ").append(expectedVersion).append("\n");
                msg.append("Current version: ").append(currentVersion).append("\n\n");
            }

            if (lastModifiedBy != null) {
                msg.append("Last modified by: ").append(lastModifiedBy).append("\n\n");
            }

            msg.append("Your changes cannot be saved. Please refresh the page to see the latest data, ");
            msg.append("then re-enter your changes.");
        } else {
            msg.append(getMessage());
        }

        return msg.toString();
    }

    /**
     * Generates a short summary for logging purposes.
     *
     * @return Brief conflict summary
     */
    public String getLogMessage() {
        return String.format(
            "OptimisticLockException: %s record %d - expected version %d, current version %d",
            recordType != null ? recordType : "Unknown",
            recordId != null ? recordId : 0L,
            expectedVersion != null ? expectedVersion : 0L,
            currentVersion != null ? currentVersion : 0L
        );
    }

    /**
     * Check if this is a known version conflict (vs. unknown cause).
     *
     * @return true if version details are available
     */
    public boolean hasVersionDetails() {
        return expectedVersion != null && currentVersion != null;
    }

    /**
     * Calculate how many versions behind the user's data is.
     *
     * @return Number of versions difference, or -1 if versions unknown
     */
    public long getVersionDifference() {
        if (expectedVersion != null && currentVersion != null) {
            return currentVersion - expectedVersion;
        }
        return -1L;
    }

    // Getters and Setters

    public Long getExpectedVersion() {
        return expectedVersion;
    }

    public void setExpectedVersion(Long expectedVersion) {
        this.expectedVersion = expectedVersion;
    }

    public Long getCurrentVersion() {
        return currentVersion;
    }

    public void setCurrentVersion(Long currentVersion) {
        this.currentVersion = currentVersion;
    }

    public String getRecordType() {
        return recordType;
    }

    public void setRecordType(String recordType) {
        this.recordType = recordType;
    }

    public Long getRecordId() {
        return recordId;
    }

    public void setRecordId(Long recordId) {
        this.recordId = recordId;
    }

    public Date getConflictTimestamp() {
        return conflictTimestamp;
    }

    public void setConflictTimestamp(Date conflictTimestamp) {
        this.conflictTimestamp = conflictTimestamp;
    }

    public String getLastModifiedBy() {
        return lastModifiedBy;
    }

    public void setLastModifiedBy(String lastModifiedBy) {
        this.lastModifiedBy = lastModifiedBy;
    }

    @Override
    public String toString() {
        return "OptimisticLockException{" +
                "recordType='" + recordType + '\'' +
                ", recordId=" + recordId +
                ", expectedVersion=" + expectedVersion +
                ", currentVersion=" + currentVersion +
                ", lastModifiedBy='" + lastModifiedBy + '\'' +
                ", conflictTimestamp=" + conflictTimestamp +
                ", message='" + getMessage() + '\'' +
                '}';
    }
}
