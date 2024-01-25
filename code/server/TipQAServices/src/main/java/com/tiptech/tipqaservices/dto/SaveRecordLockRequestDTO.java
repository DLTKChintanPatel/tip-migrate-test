// LINT_TAG E4B45DA0A81EB5ECBB52A7B892BF45C993A6392D1B9FDFECBBDA1BCACB81ED26
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GLockFile;


public class SaveRecordLockRequestDTO {
    private GLockFile recordLock;

    public void setRecordLock(GLockFile recordLock) {
        this.recordLock = recordLock;
    }

    public GLockFile getRecordLock() {
        return recordLock;
    }
}
