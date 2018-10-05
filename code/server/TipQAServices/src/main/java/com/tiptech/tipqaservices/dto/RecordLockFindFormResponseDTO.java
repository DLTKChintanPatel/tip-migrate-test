// LINT_TAG 535CDC029DE7CD707D1DEA4494248CA674E64B1575A4DF4A2F511626DB3A2EAD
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
