// LINT_TAG 6B06348DC4CF99C56256F3FFDD6A3A9E200C772542E5226DD21747776F798FDF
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
