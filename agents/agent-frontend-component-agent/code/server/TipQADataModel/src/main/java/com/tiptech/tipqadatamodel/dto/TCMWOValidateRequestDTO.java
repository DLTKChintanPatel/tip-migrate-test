// LINT_TAG A75A46561E83D11D575C10C249C8547A384102BE95B0123E50D53E2AE633384E
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;


public class TCMWOValidateRequestDTO extends BaseRequestDTO {
    
    @JsonProperty("parent")
    private String parent;
    @JsonProperty("child")
    private String child;

    public String getParent() {
        return parent;
    }

    public void setParent(String parent) {
        this.parent = parent;
    }

    public String getChild() {
        return child;
    }

    public void setChild(String child) {
        this.child = child;
    }
}
