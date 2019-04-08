package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Getter;
import lombok.Setter;

public class TCMWOChildRequestDTO extends BaseRequestDTO {
    @Getter
    @Setter
    @JsonProperty("childWorkOrder")
    public String childIdentifier;
}

