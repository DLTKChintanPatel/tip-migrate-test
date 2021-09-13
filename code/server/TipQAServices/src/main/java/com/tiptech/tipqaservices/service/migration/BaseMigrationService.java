// LINT_TAG CCEEB486A62112E25F5474046FAE0460B2F4344715389B074A41CF455FF71DF4
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.RecordAndStatus;
import com.tiptech.tipqaservices.enums.MigrationEnums;

import java.util.Map;

public class BaseMigrationService {
    protected ImportTracker.OPERATION_TYPE getOperationType(boolean recordExists, ImportTracker tracker) {
        return !recordExists ? ImportTracker.OPERATION_TYPE.INSERT
                : (tracker.getConfiguration().isOverwriteIfRecordExists() ? ImportTracker.OPERATION_TYPE.OVERWRITE : null);
    }

    protected <T> RecordAndStatus<T> getRecordAndStatus(Map<String, RecordAndStatus<T>> map, String key, T defaultRecord) {
        return map.getOrDefault(key, new RecordAndStatus<>(defaultRecord, MigrationEnums.MigrationStatus.FAIL));
    }

    protected <T, U> U validateImportedRecord(Map<String, RecordAndStatus<T>> map, String key, U value) {
        if (value == null) {
            return null;
        }
        RecordAndStatus<T> status = map.getOrDefault(key, new RecordAndStatus<>(null, MigrationEnums.MigrationStatus.FAIL));
        return (status != null && status.getStatus() == MigrationEnums.MigrationStatus.PASS) ? value : null;
    }

    protected <T> boolean importedRecordPassed(Map<String, RecordAndStatus<T>> map, String key) {
        if (key == null) {
            return false;
        } else {
            RecordAndStatus<T> status = map.getOrDefault(key, new RecordAndStatus<>(null, MigrationEnums.MigrationStatus.FAIL));
            return status != null && status.getStatus() != MigrationEnums.MigrationStatus.FAIL;
        }
    }

    protected <T> boolean isRecordStatusPassed(RecordAndStatus<T> recordAndStatus) {
        if (recordAndStatus == null) {
            return false;
        } else {
            return recordAndStatus.getStatus() != MigrationEnums.MigrationStatus.FAIL;
        }
    }

    protected String validateApprovalGroupOrLoginId(Map<String, RecordAndStatus<GApprGroups>> recordAndStatusMap, String value, ImportTracker importTracker) {
        if (value == null) {
            return null;
        } else if (TipUtils.isApprovalGroup(value)) {
            RecordAndStatus<GApprGroups> status = recordAndStatusMap.get(value);
            return (status != null && status.getStatus() != MigrationEnums.MigrationStatus.FAIL) ? value : null;
        } else {
            return importTracker.getLoginIdMap().get(value) != null ? value : null;
        }
    }

    protected String makeExistingRelationLabel(String singularRelationLabel) {
        return "Existing " + singularRelationLabel + "s";
    }
}
