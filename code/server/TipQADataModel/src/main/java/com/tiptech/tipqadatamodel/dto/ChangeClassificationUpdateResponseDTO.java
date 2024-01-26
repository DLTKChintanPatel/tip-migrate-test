// LINT_TAG 59E167EB909328AB805B9CEDAC2691B76C956AF8C93C57C6FBBE89D81EE93B9E

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CmChangeClassification;

public class ChangeClassificationUpdateResponseDTO extends BaseDTO{
    private CmChangeClassification changeClassificationRecord;
    
    public CmChangeClassification getChangeClassificationRecord() {
        return changeClassificationRecord;
    }

    public void setChangeClassificationRecord(CmChangeClassification changeClassificationRecord) {
        this.changeClassificationRecord = changeClassificationRecord;
    }
}
