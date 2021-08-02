// LINT_TAG 92B17AF2D5E0CBE6566272C9A464B2449227A393C8BB50FEAFED4277FBB665B7
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.RecordAndStatus;
import com.tiptech.tipqaservices.enums.MigrationEnums;

import java.util.Map;

public class BaseMigrationService {
    protected ImportTracker.OPERATION_TYPE getOperationType(boolean recordExists, ImportTracker tracker) {
        return !recordExists ? ImportTracker.OPERATION_TYPE.INSERT
                    : (tracker.getConfiguration().isOverwriteIfRecordExists() ? ImportTracker.OPERATION_TYPE.OVERWRITE: null);
    }
    protected <T> RecordAndStatus<T> getRecordAndStatus(Map<String, RecordAndStatus<T>> map, String key, T defaultRecord) {
        return  map.getOrDefault(key, new RecordAndStatus<>(defaultRecord, MigrationEnums.MigrationStatus.FAIL));
    }
    protected <T, U> U validateImportedRecord(Map<String, RecordAndStatus<T>> map, String key, U value) {
        if(value == null) {
            return null;
        }
        RecordAndStatus status = map.getOrDefault(key, new RecordAndStatus<>(null, MigrationEnums.MigrationStatus.FAIL));
        return status.getStatus() == MigrationEnums.MigrationStatus.PASS ? value: null;
    }
}
