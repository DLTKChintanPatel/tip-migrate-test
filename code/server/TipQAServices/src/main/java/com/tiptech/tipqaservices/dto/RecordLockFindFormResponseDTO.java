// LINT_TAG 8BE49221D3908C67714D494346D1080D1E2F680FDC60546E532E948589DA9F62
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
