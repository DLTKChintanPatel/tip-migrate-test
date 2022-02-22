// LINT_TAG 97674132B681BB5E606BE3A435D39CC575F41C62CFBBE4D104478677D501D41E
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.domain.ChProductGroup;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ProductGroupUpdateRequestDTO extends BaseRequestDTO {

    private ChProductGroup productGroupRecord;
    private boolean isNew;
    @JsonProperty("isReactivating")
    private boolean isReactivating;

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

    public boolean isReactivating() {
        return isReactivating;
    }

    public void setReactivating(boolean reactivating) {
        this.isReactivating = reactivating;
    }
}
