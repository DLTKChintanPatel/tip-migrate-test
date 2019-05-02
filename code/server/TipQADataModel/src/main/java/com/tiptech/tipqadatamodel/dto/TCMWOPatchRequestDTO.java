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
