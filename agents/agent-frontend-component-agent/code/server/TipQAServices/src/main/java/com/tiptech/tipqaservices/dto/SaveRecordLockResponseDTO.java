// LINT_TAG 27205AE4208901B6AF086948B40BC6BA955C25B667B471B98BEB2820925FA5C2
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
