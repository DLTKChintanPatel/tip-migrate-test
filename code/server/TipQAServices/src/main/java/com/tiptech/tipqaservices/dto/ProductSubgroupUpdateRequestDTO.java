// LINT_TAG 47AC97D3B23CC07325B1DC30D9F0B385E16F5887E1AB487CAFD91AB960BCEA68
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.domain.ChProductSubgroup;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ProductSubgroupUpdateRequestDTO extends BaseRequestDTO {

    private ChProductSubgroup productSubgroupRecord;
    private boolean isNew;
    @JsonProperty("isReactivating")
    private boolean isReactivating;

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

    public boolean isReactivating() {
        return isReactivating;
    }

    public void setReactivating(boolean reactivating) {
        this.isReactivating = reactivating;
    }
}
