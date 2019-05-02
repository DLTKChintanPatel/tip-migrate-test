// LINT_TAG D6562558CFFB112D92DA0D288E50D7AAEEB8E3B36AA88EF543556F31A8D483F7
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Getter;
import lombok.Setter;

public class TCMWORelationsRequestDTO extends BaseRequestDTO {
    @Getter
    @Setter
    @JsonProperty("parentWorkOrder")
    public String parentIdentifier;
}
