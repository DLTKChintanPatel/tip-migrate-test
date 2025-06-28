// LINT_TAG 2BB7CF0C734431092EE847A3D7C3A7DCBDEC273C0A33B870AB8BE226B4818D91
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;


@Getter
@Setter
@NoArgsConstructor
public class WOMaterialInfoRequestDTO extends BaseRequestDTO {
    @JsonProperty
    private String parentWorkOrder;
    private String screenName;
    private List<String> parentWorkOrderList;
}

