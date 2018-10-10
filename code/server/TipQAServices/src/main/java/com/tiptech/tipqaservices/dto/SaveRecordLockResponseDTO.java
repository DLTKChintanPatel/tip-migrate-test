// LINT_TAG C0201F4ACB2B1578C04CC0E6D058E74397145C0A63B102A4A993A9A8A60E2BAA
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GLockFile;


public class SaveRecordLockResponseDTO extends SuccessDTO{
    private GLockFile recordLock;

    public void setRecordLock(GLockFile recordLock) {
        this.recordLock = recordLock;
    }

    public GLockFile getRecordLock() {
        return recordLock;
    }
}
