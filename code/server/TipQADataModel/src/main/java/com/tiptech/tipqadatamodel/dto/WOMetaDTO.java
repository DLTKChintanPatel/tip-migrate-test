// LINT_TAG EB16116622C4FED1F8158AE8FCA0A34C849E52D66E0743D8F52A782A9ECD7B5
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
