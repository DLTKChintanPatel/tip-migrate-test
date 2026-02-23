// Issue 2407204: Unified Concurrent Edit Conflict Handler
// Provides consistent messaging for both Record Locking and Optimistic Locking
import { Injectable } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { buildConcurrentEditMessage, ConcurrentEditActions } from '../../utils/concurrentEditMessageUtils';

export interface ConflictDetails {
    expectedVersion: number;
    currentVersion: number;
    recordType: string;
    recordId: number;
    lastModifiedBy?: string;
}

/**
 * Unified service for handling concurrent edit conflicts (HTTP 409)
 * across all modules in TIP application.
 *
 * Provides consistent user messaging whether conflict is from:
 * - Record Locking (pessimistic) - "User X has locked this record"
 * - Optimistic Locking - "User X has saved changes"
 *
 * Both show same message format to user for consistency.
 *
 * @example
 * // In component error handler:
 * if (this.conflictHandler.isConflict(error)) {
 *     this.conflictHandler.handleConflict(
 *         error,
 *         null,  // refresh not used in TIP
 *         this.messageService
 *     );
 * }
 */
@Injectable({ providedIn: 'root' })
export class ConflictHandlerService {

    /**
     * Checks if HTTP error is an optimistic lock conflict (409 Conflict)
     * @param error HTTP error response from backend
     * @returns true if error status is 409
     */
    isConflict(error: HttpErrorResponse): boolean {
        return error.status === 409;
    }

    /**
     * Extracts conflict details from error response
     * @param error HTTP 409 error response
     * @returns Conflict details or null if not a conflict
     */
    getConflictDetails(error: HttpErrorResponse): ConflictDetails | null {
        if (!this.isConflict(error)) {
            return null;
        }

        const errorData = error.error;
        return {
            expectedVersion: errorData.expectedVersion,
            currentVersion: errorData.currentVersion,
            recordType: errorData.recordType || 'Record',
            recordId: errorData.recordId,
            lastModifiedBy: errorData.lastModifiedBy
        };
    }

    /**
     * Builds unified user-friendly conflict message using centralized utility
     * Consistent with record locking messages across all modules
     * @param details Conflict details from error response
     * @returns Formatted message for display to user
     */
    buildConflictMessage(details: ConflictDetails): string {
        // Use centralized message builder for consistency
        return buildConcurrentEditMessage({
            recordType: details.recordType,
            userName: details.lastModifiedBy,
            action: ConcurrentEditActions.SAVED_CHANGES,
            timestamp: new Date()
        });
    }

    /**
     * Generic conflict handler - shows unified dialog consistent with record locking
     * Note: Refresh callback not used since TIP application requires manual re-query
     * @param error HTTP 409 error response
     * @param refreshCallback Function to call if user chooses to refresh (optional, not used in TIP)
     * @param messageService Message dialog service (TIP-specific)
     */
    handleConflict(
        error: HttpErrorResponse,
        refreshCallback: () => void,
        messageService: any
    ): void {
        const details = this.getConflictDetails(error);
        if (!details) {
            return;
        }

        const message = this.buildConflictMessage(details);

        // Show OK-only dialog since refresh doesn't work in TIP application
        // User must manually re-query the record
        // Note: 'Ok' matches MESSAGE_DIALOG_BOX.OK enum value
        messageService.show(message, 'Ok');
    }

    /**
     * Simplified conflict handler for cases where message service format differs
     * @param error HTTP 409 error response
     * @param refreshCallback Function to call if user chooses to refresh
     * @param showDialog Function to show dialog (module-specific implementation)
     */
    handleConflictCustom(
        error: HttpErrorResponse,
        refreshCallback: () => void,
        showDialog: (message: string, callback: (result: boolean) => void) => void
    ): void {
        const details = this.getConflictDetails(error);
        if (!details) {
            return;
        }

        const message = this.buildConflictMessage(details);

        showDialog(message, (shouldRefresh: boolean) => {
            if (shouldRefresh) {
                refreshCallback();
            }
        });
    }
}
