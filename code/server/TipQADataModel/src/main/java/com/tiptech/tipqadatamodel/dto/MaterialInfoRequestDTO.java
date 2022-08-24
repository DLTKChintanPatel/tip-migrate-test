// LINT_TAG BD851704EB053021E69C071EE6DC2F4A2943D64367F9DA1C4CCDD6490E48B7C9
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
    private List<String> transactionOutSnList;
    private String transactionType;
}
