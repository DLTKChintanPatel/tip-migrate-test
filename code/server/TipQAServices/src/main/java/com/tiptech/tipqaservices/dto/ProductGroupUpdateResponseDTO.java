// LINT_TAG 301BB26013AEFB936330932DDA3DD509687579D095877C1BFB1FD8DC9BE239FC
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChProductGroup;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ProductGroupUpdateResponseDTO extends BaseRequestDTO {

    private ChProductGroup productGroupRecord;

    public ChProductGroup getProductGroupRecord() {
        return productGroupRecord;
    }

    public void setProductGroupRecord(ChProductGroup productGroupRecord) {
        this.productGroupRecord = productGroupRecord;
    }
    
}
