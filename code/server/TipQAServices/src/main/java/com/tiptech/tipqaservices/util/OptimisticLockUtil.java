// LINT_TAG OPTIMISTIC_LOCK_UTIL_2407204
package com.tiptech.tipqaservices.util;

import com.tiptech.tipqaservices.error.OptimisticLockException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * Generic utility class for optimistic locking operations.
 * Provides reusable methods for version validation across all modules.
 *
 * <h3>Usage Example:</h3>
 * <pre>
 * // In Service layer - Pre-check version before update
 * OptimisticLockUtil.validateVersion(
 *     requestRecord.getVersion(),
 *     dbRecord.getVersion(),
 *     "NC",
 *     dbRecord.getNcsn(),
 *     dbRecord.getWhoModified()
 * );
 *
 * // In DAO layer - Check update result
 * int rowsUpdated = query.executeUpdate();
 * OptimisticLockUtil.checkUpdateResult(
 *     rowsUpdated,
 *     record.getVersion(),
 *     "NC",
 *     record.getNcsn()
 * );
 * </pre>
 *
 * @author TIP Development Team
 * @since Issue 2407204 - Multi-User Concurrent Editing Fix
 */
public class OptimisticLockUtil {

    private static final Logger logger = LoggerFactory.getLogger(OptimisticLockUtil.class);

    /**
     * Validates that the expected version matches the current version in database.
     * This is the "pre-check" step before attempting database update.
     *
     * @param expectedVersion Version number from user's request
     * @param currentVersion Version number from database
     * @param recordType Module code (NC, CA, IP, etc.)
     * @param recordId Record identifier (NCSN, CASN, etc.)
     * @param lastModifiedBy User who last modified the record (optional)
     * @throws OptimisticLockException if versions don't match
     */
    public static void validateVersion(Long expectedVersion,
                                       Long currentVersion,
                                       String recordType,
                                       Long recordId,
                                       String lastModifiedBy) {

        // Handle null versions
        if (expectedVersion == null) {
            logger.warn("Expected version is null for {} record {}", recordType, recordId);
            throw new OptimisticLockException(
                "Version information is missing. Please refresh the page and try again.",
                null,
                currentVersion,
                recordType,
                recordId
            );
        }

        if (currentVersion == null) {
            logger.warn("Current version is null for {} record {} - record may not exist",
                       recordType, recordId);
            throw new OptimisticLockException(
                "Record not found or version information is missing.",
                expectedVersion,
                null,
                recordType,
                recordId
            );
        }

        // Check version match
        if (!expectedVersion.equals(currentVersion)) {
            logger.warn("Optimistic lock conflict for {} record {}: expected version {}, current version {}",
                       recordType, recordId, expectedVersion, currentVersion);

            throw new OptimisticLockException(
                "Record was modified by another user. Please refresh and try again.",
                expectedVersion,
                currentVersion,
                recordType,
                recordId,
                lastModifiedBy
            );
        }

        logger.debug("Version validation passed for {} record {}: version {}",
                    recordType, recordId, expectedVersion);
    }

    /**
     * Checks the result of an UPDATE query to ensure it affected exactly one row.
     * If zero rows were updated, it indicates an optimistic lock conflict.
     *
     * @param rowsUpdated Number of rows affected by UPDATE query
     * @param expectedVersion Version number used in the WHERE clause
     * @param recordType Module code (NC, CA, IP, etc.)
     * @param recordId Record identifier (NCSN, CASN, etc.)
     * @throws OptimisticLockException if no rows were updated (version mismatch)
     */
    public static void checkUpdateResult(int rowsUpdated,
                                         Long expectedVersion,
                                         String recordType,
                                         Long recordId) {

        if (rowsUpdated == 0) {
            // Version mismatch detected at database level
            // Either:
            // 1. Another user saved changes (version incremented)
            // 2. Record was deleted
            // 3. Record identifier changed (unlikely)

            logger.warn("Optimistic lock failure for {} record {}: version {} not found. " +
                       "UPDATE affected 0 rows. Another user may have saved changes.",
                       recordType, recordId, expectedVersion);

            throw new OptimisticLockException(
                "Record was modified by another user. Please refresh and try again.",
                expectedVersion,
                null, // Current version unknown at this point
                recordType,
                recordId
            );
        }

        if (rowsUpdated > 1) {
            // This should NEVER happen with proper WHERE clause (PK + VERSION)
            logger.error("CRITICAL: UPDATE affected {} rows for {} record {}. " +
                        "Expected 1 row. Database integrity issue!",
                        rowsUpdated, recordType, recordId);

            throw new RuntimeException(
                String.format("Database integrity error: UPDATE affected %d rows for %s record %d. " +
                             "Expected 1 row. Contact system administrator.",
                             rowsUpdated, recordType, recordId)
            );
        }

        logger.debug("UPDATE successful for {} record {}: {} row affected",
                    recordType, recordId, rowsUpdated);
    }

    /**
     * Initializes version to 1 for new records.
     * Call this when creating a new record.
     *
     * @param version Current version value (may be null)
     * @return 1 if version is null, otherwise returns the provided version
     */
    public static Long initializeVersion(Long version) {
        if (version == null) {
            logger.debug("Initializing version to 1 for new record");
            return 1L;
        }
        return version;
    }

    /**
     * Generates a user-friendly error message for optimistic lock conflicts.
     * This message can be displayed directly to end users.
     *
     * @param expectedVersion Version the user had when they loaded the record
     * @param currentVersion Current version in the database
     * @param recordType Module code (NC, CA, IP, etc.)
     * @param recordId Record identifier
     * @param lastModifiedBy User who last modified the record (optional)
     * @return Formatted error message suitable for display
     */
    public static String buildUserErrorMessage(Long expectedVersion,
                                               Long currentVersion,
                                               String recordType,
                                               Long recordId,
                                               String lastModifiedBy) {

        StringBuilder msg = new StringBuilder();
        msg.append("⚠️ CONCURRENT MODIFICATION DETECTED\n\n");
        msg.append("This ").append(recordType).append(" record (ID: ")
           .append(recordId).append(") was modified by another user while you were editing.\n\n");

        if (expectedVersion != null && currentVersion != null) {
            msg.append("Your version: ").append(expectedVersion).append("\n");
            msg.append("Current version: ").append(currentVersion).append("\n");

            long versionDiff = currentVersion - expectedVersion;
            if (versionDiff > 0) {
                msg.append("Changes made by others: ").append(versionDiff).append("\n\n");
            }
        }

        if (lastModifiedBy != null && !lastModifiedBy.isEmpty()) {
            msg.append("Last modified by: ").append(lastModifiedBy).append("\n\n");
        }

        msg.append("Your changes have NOT been saved.\n\n");
        msg.append("Would you like to refresh the page and see the latest data?\n\n");
        msg.append("⚠️ WARNING: Refreshing will discard your unsaved changes. ");
        msg.append("You may want to copy your data before refreshing.");

        return msg.toString();
    }

    /**
     * Logs optimistic lock conflict details for monitoring and debugging.
     * Call this from catch blocks to ensure conflicts are tracked.
     *
     * @param e The OptimisticLockException
     * @param additionalContext Any additional context (method name, user, etc.)
     */
    public static void logConflict(OptimisticLockException e, String additionalContext) {
        logger.warn("Optimistic lock conflict detected: {} | Context: {} | {}",
                   e.getLogMessage(),
                   additionalContext != null ? additionalContext : "N/A",
                   e.getMessage());

        // Future enhancement: Publish metrics to monitoring system
        // publishConflictMetric(e.getRecordType(), e.getVersionDifference());
    }

    /**
     * Determines if a conflict should trigger a user notification.
     * Some conflicts may be handled automatically without user interaction.
     *
     * @param e The OptimisticLockException
     * @return true if user should be notified, false for automatic retry
     */
    public static boolean shouldNotifyUser(OptimisticLockException e) {
        // Future enhancement: Implement automatic retry logic for minor conflicts
        // For now, always notify user
        return true;
    }

    // Private constructor to prevent instantiation
    private OptimisticLockUtil() {
        throw new UnsupportedOperationException("Utility class cannot be instantiated");
    }
}
