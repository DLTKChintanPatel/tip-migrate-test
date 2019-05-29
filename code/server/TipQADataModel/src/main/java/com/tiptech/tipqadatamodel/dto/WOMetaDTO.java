// LINT_TAG 152989A132F36538757A16A2C2A79E9FF8AACFB2DBBA6B84133BE5C7E5194754
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class WOMetaDTO {
    @JsonProperty
    public String intent;
    @JsonProperty("childWorkOrder")
    public String target;
}
