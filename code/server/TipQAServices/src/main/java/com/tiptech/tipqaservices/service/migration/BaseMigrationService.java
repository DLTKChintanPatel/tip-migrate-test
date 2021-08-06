// LINT_TAG A1A4F54D2F6E20386091193105052039898B721137626893B27A05758987A1FF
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
            return status.getStatus() == MigrationEnums.MigrationStatus.PASS;
        }
    }
}
