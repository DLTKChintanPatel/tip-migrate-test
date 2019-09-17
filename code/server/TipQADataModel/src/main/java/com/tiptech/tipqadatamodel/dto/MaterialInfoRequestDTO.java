// LINT_TAG 50D3F7EB412B6705C744D7B8DB978008BAD42DC40C1422B9607BC9FE015F8D13
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class MaterialInfoRequestDTO extends BaseRequestDTO {
    @JsonProperty
    private String transactionId;
    private String businessUnit;
}
