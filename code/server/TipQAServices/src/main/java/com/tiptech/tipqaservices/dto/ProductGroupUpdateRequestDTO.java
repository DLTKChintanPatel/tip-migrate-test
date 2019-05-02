// LINT_TAG C5B0797710F224947B19E2CEAF66FB6AF6DBE8DE91A4D62F62B7B1D227BBA75E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChProductGroup;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ProductGroupUpdateRequestDTO extends BaseRequestDTO {

    private ChProductGroup productGroupRecord;
    private boolean isNew;

    public ChProductGroup getProductGroupRecord() {
        return productGroupRecord;
    }

    public void setProductGroupRecord(ChProductGroup productGroupRecord) {
        this.productGroupRecord = productGroupRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
    
}
