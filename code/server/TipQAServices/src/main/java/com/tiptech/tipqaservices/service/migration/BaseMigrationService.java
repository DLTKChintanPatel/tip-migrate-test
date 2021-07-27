// LINT_TAG 92B17AF2D5E0CBE6566272C9A464B2449227A393C8BB50FEAFED4277FBB665B7
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqaservices.dto.migration.ImportTracker;

public class BaseMigrationService {
    protected ImportTracker.OPERATION_TYPE getOperationType(boolean recordExists, ImportTracker tracker) {
        return !recordExists ? ImportTracker.OPERATION_TYPE.INSERT
                    : (tracker.getConfiguration().isOverwriteIfRecordExists() ? ImportTracker.OPERATION_TYPE.OVERWRITE: null);
    }
}
