// LINT_TAG 7696E2D9ED6D01A2DBBB9BE764E26D91E635D2D0CCC9C47BA77408BF4DC06393
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class TCMWOPatchRequestDTO extends TCMWORelationDTO {
    @JsonProperty
    private WOMetaDTO meta;


}
