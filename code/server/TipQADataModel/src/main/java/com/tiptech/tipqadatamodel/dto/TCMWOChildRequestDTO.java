// LINT_TAG 8E4289936F87CB4C03431FF614887316CF01E5931C4EA044A76254CD21434E42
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

