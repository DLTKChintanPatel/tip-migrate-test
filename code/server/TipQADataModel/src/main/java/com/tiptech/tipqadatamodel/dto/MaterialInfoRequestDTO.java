// LINT_TAG E1E4BF1EDA62738E3EBBA78F207C107715202DB29B520AD1D830D19A9F033975
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
public class MaterialInfoRequestDTO extends BaseRequestDTO {
    @JsonProperty
    private String transactionId;
    private String businessUnit;
    private List<String> transactionIdList;
}
