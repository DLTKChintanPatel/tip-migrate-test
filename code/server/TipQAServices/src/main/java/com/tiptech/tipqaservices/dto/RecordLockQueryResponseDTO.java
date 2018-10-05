// LINT_TAG 7C85C0ECA25ED27C9671C2CD0FF6590CBE915D13FAFAB76FAA11CAD56F1B1BBC
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GLockFile;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class RecordLockQueryResponseDTO  extends BaseDTO{
    private List<GLockFile> recordLockList;

    public void setRecordLockList(List<GLockFile> recordLockList) {
        this.recordLockList = recordLockList;
    }

    public List<GLockFile> getRecordLockList() {
        return recordLockList;
    }
}
