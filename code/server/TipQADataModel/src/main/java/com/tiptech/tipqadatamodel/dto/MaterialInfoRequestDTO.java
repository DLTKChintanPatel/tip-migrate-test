// LINT_TAG A4783F7BC4E25E294E485C1E11278FFE980C6706A8391F28D741CB40F1EFD015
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
}
