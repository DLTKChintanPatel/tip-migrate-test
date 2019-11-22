// LINT_TAG F90DBA76F1DD96BF6107694CC599FE3DB704CFCAF71904DB90A6A94186497656
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public class TCMWOPatchRequestDTO extends TCMWORelationDTO {
    
    @JsonProperty
    private WOMetaDTO meta;

    public WOMetaDTO getMeta() {
        return meta;
    }

    public void setMeta(WOMetaDTO meta) {
        this.meta = meta;
    }
}
