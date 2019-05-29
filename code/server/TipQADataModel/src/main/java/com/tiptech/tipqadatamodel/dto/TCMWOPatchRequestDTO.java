// LINT_TAG EAFF4A0D96B7688DBC4888B9FD0E95A359AF77AB28D7271BB2E53A2EBD4A298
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
