// LINT_TAG BF0B23009620818333105A52A943249341368F6AF41E18AA5088BD58EE0925BA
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
