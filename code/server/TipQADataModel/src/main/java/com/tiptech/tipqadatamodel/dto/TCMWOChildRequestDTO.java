// LINT_TAG D079079177E2CDBDFE421C2FCD794A37A8B5057395CF626AE2D95910A99AD9AB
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

