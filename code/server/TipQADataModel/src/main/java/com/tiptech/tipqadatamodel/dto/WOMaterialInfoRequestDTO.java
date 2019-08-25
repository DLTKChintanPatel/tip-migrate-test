// LINT_TAG ADDA8A3138B48A6FC6AAF3A675CFDBAFC948C363AF928A5F7BCF8E3687EFEBDB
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
    private String screenName;
}

