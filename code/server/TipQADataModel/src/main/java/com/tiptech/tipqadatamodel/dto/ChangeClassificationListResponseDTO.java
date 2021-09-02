// LINT_TAG 51B361054414E19318F937F0BC6E7651614761D376E5572FC7DE0E2AF34B4C74

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CmChangeClassification;

import java.util.List;

public class ChangeClassificationListResponseDTO extends BaseDTO{
    private List<CmChangeClassification> changeClassificationRecordList;
    
    public List<CmChangeClassification> getChangeClassificationRecordList() {
        return changeClassificationRecordList;
    }

    public void setChangeClassificationRecordList(List<CmChangeClassification> changeClassificationRecordList) {
        this.changeClassificationRecordList = changeClassificationRecordList;
    }
}
