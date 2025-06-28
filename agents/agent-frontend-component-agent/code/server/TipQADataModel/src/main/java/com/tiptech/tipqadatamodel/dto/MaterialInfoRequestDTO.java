// LINT_TAG 77A7846B0EAAEED98C01CEF0280622FB73B105C4FB03290063AA5AD341ACD7F8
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
