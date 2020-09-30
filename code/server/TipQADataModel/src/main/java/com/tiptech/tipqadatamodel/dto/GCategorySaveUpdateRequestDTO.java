// LINT_TAG 6231158EE2A934B8AD88CCC681C7D44F74D97257C22CA3B5B3A99CBDF0ED3254
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GCategory;

public class GCategorySaveUpdateRequestDTO extends BaseRequestDTO {
    private GCategory gCategory;

    public GCategory getgCategory() {
        return gCategory;
    }

    public void setgCategory(GCategory gCategory) {
        this.gCategory = gCategory;
    }
}
