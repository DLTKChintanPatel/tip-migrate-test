// LINT_TAG D54EA15AC6BCDAEE47C2F3BAE82DEE7024B5BD39BD04FE541301E29ED71FE682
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

