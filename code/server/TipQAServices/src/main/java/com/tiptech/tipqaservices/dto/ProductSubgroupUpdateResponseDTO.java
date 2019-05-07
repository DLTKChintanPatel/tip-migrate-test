// LINT_TAG 83D6DBF57E557FCB6F97BAA235B155C77B6AAD2682419EAD3E2325B3DEC42686
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChProductSubgroup;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ProductSubgroupUpdateResponseDTO extends BaseRequestDTO {

    private ChProductSubgroup productSubgroupRecord;

    public ChProductSubgroup getProductSubgroupRecord() {
        return productSubgroupRecord;
    }

    public void setProductSubgroupRecord(ChProductSubgroup productSubgroupRecord) {
        this.productSubgroupRecord = productSubgroupRecord;
    }
    
}
