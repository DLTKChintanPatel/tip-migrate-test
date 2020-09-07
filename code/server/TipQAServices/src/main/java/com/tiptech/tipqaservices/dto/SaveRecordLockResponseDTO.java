// LINT_TAG 733FB20FAFBB60FC5A4E0FADB7DAEC6FC8FA22213025CA3E1255B8323A8F1457
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GLockFile;


public class SaveRecordLockResponseDTO extends SuccessDTO{
    private GLockFile recordLock;
    private RecordLockStatusDTO lockStatus;

    public void setRecordLock(GLockFile recordLock) {
        this.recordLock = recordLock;
    }

    public GLockFile getRecordLock() {
        return recordLock;
    }

    public RecordLockStatusDTO getLockStatus() {
        return lockStatus;
    }

    public void setLockStatus(RecordLockStatusDTO lockStatus) {
        this.lockStatus = lockStatus;
    }
}
