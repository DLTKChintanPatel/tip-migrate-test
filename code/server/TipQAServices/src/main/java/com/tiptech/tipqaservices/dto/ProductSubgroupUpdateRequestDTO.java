// LINT_TAG 37F7E3939E2C8329274A1F4D7E32921A818CD6EC638E8EB26A320074057B7D02
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChProductSubgroup;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ProductSubgroupUpdateRequestDTO extends BaseRequestDTO {

    private ChProductSubgroup productSubgroupRecord;
    private boolean isNew;

    public ChProductSubgroup getProductSubgroupRecord() {
        return productSubgroupRecord;
    }

    public void setProductSubgroupRecord(ChProductSubgroup productSubgroupRecord) {
        this.productSubgroupRecord = productSubgroupRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
    
}
