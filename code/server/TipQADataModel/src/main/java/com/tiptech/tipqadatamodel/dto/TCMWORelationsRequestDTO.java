// LINT_TAG 3AE1DB2AC163B102E5452B5219C37C0886E51EB8DE52A63E8222D7FEABED883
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
