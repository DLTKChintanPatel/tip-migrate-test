// LINT_TAG 4393B7BE7854A15FE0F3D43160014643B9AC2617423C037C591AAD8BFE3EE9C6
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;


@Getter
@Setter
@NoArgsConstructor
public class WOMaterialInfoRequestDTO extends BaseRequestDTO {
    @JsonProperty
    private String parentWorkOrder;
}

