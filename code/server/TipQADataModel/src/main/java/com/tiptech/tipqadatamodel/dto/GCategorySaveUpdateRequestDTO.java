// LINT_TAG F87E58B868886E5F3D718FEE67AFBA72F783F671BA2F4F305F72CAD57F9134E
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.domain.GCategory;

public class GCategorySaveUpdateRequestDTO extends BaseRequestDTO {
    private GCategory gCategory;
    @JsonProperty("isReactivating")
    private Boolean isReactivating;

    public GCategory getgCategory() {
        return gCategory;
    }

    public void setgCategory(GCategory gCategory) {
        this.gCategory = gCategory;
    }

    public Boolean getReactivating() {
        return isReactivating;
    }

    public void setReactivating(Boolean reactivating) {
        isReactivating = reactivating;
    }
}
