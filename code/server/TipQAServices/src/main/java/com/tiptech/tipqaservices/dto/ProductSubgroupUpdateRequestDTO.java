// LINT_TAG 86C045BEB31C0A15DF499870D92C1C68E56FDBCF2944748B35916E812A602BEB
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
