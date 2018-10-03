// LINT_TAG 8BFACF282FA4B85EFF7C99B925214FB6C2A7C0CEA5C1409B741B986FAF3BB04F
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
