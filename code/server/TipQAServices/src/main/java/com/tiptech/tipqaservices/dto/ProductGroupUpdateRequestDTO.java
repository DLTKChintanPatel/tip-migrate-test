// LINT_TAG 34CC2F9811ECD0E037F8E6E7A7D6FC603A821047E85B6CDA86DB9F47AF7EBF03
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
