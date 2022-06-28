// LINT_TAG D0C30A0B6AF27E57D518A76EB6A5E2126D7FE90F350A523134EAE9152A3D733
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
}
