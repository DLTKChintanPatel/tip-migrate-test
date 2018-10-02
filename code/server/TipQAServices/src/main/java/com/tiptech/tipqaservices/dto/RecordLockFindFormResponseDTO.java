// LINT_TAG BA4611C864D297CC7078AB1C51A72F456BABE4BFEC2F480C4213569B987B7D86
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GLockFile;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class RecordLockFindFormResponseDTO extends BaseDTO{
    private List<GLockFile> lockFileList;

    public void setLockFileList(List<GLockFile> lockFileList) {
        this.lockFileList = lockFileList;
    }

    public List<GLockFile> getLockFileList() {
        return lockFileList;
    }
}
