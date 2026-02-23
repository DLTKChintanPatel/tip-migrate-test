/**
 * Issue 2407204: Unified Concurrent Edit Message Utility
 *
 * Centralized message generation for both:
 * - Record Locking (pessimistic locking)
 * - Optimistic Locking (version-based concurrency control)
 *
 * This ensures consistent user experience across all modules and scenarios.
 */

export interface ConcurrentEditMessageParams {
    /** Type of record being edited (e.g., "Nonconformance", "Corrective Action", "Audit Record") */
    recordType?: string;

    /** User who is editing or has saved the record */
    userName?: string;

    /** Login ID of the user (fallback if userName not available) */
    loginId?: string;

    /** Action taken: "Currently editing" for locks, "Saved changes" for optimistic conflicts */
    action?: string;

    /** Timestamp when the action occurred */
    timestamp?: string | Date;
}

/**
 * Generates unified concurrent edit message for both record locking and optimistic locking
 *
 * @param params Message parameters
 * @returns Formatted message string for display to user
 *
 * @example
 * // Record Locking scenario
 * const message = buildConcurrentEditMessage({
 *     recordType: 'Corrective Action',
 *     userName: 'John Smith',
 *     action: 'Currently editing',
 *     timestamp: '02/19/2026, 04:54:53 pm'
 * });
 *
 * @example
 * // Optimistic Locking scenario
 * const message = buildConcurrentEditMessage({
 *     recordType: 'Nonconformance',
 *     userName: 'Jane Doe',
 *     action: 'Saved changes',
 *     timestamp: new Date()
 * });
 */
export function buildConcurrentEditMessage(params: ConcurrentEditMessageParams): string {
    let message = '⚠️ Concurrent Edit Detected\n\n';

    // Use recordType if provided, otherwise default to "Record"
    const recordType = params.recordType || 'Record';
    message += `This ${recordType} is being modified by another user.\n\n`;

    // Show user name (prefer userName, fallback to loginId)
    const userName = params.userName || params.loginId || 'Another user';
    message += `User: ${userName}\n`;

    // Action: "Currently editing" for locks, "Saved changes" for optimistic conflicts
    const action = params.action || 'Saved changes';
    message += `Action: ${action}\n`;

    // Timestamp - format if Date object, otherwise use as-is
    let timestamp: string;
    if (params.timestamp instanceof Date) {
        timestamp = params.timestamp.toLocaleString();
    } else {
        timestamp = params.timestamp || new Date().toLocaleString();
    }
    message += `Time: ${timestamp}\n\n`;

    // Warning message
    message += 'Your changes have NOT been saved.\n\n';

    // Resolution instruction
    message += 'Please re-query the record to see the latest data.';

    return message;
}

/**
 * Action constants for consistent usage across modules
 */
export const ConcurrentEditActions = {
    /** User has record locked for editing (record locking) */
    CURRENTLY_EDITING: 'Currently editing',

    /** User has already saved changes (optimistic locking) */
    SAVED_CHANGES: 'Saved changes'
} as const;
