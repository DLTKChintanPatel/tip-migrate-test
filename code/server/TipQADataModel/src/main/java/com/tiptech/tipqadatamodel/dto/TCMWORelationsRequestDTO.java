package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Getter;
import lombok.Setter;

public class TCMWORelationsRequestDTO extends BaseRequestDTO {
    @Getter
    @Setter
    @JsonProperty("parentWorkOrder")
    public String parentIdentifier;
}
