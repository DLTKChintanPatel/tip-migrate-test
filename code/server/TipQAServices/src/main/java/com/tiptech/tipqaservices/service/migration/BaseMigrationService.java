// LINT_TAG 43313568C70F0D550A1BD41B29211C0C749A692E32EA47E096DE375000823011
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
    protected <T> boolean importedRecordPassed(Map<String, RecordAndStatus<T>> map, String key) {
        if (key == null) {
            return false;
        } else {
            RecordAndStatus status = map.getOrDefault(key, new RecordAndStatus<>(null, MigrationEnums.MigrationStatus.FAIL));
            return status.getStatus() != MigrationEnums.MigrationStatus.FAIL;
        }
    }
}
