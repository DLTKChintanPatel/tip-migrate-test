package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.domain.TCMAllocationStatus;

public class TCMAllocationStatusDTO {
    @JsonProperty("business_unit")
    String businessUnit;

    private TCMAllocationStatusDTO(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public static TCMAllocationStatusDTO fromEntity(TCMAllocationStatus entity) {
        return new TCMAllocationStatusDTO(
                entity.getBusinessUnit()
        );
    }
}
