// LINT_TAG E8E453FFDBE2079A22BCFE01689DBF4FF2AB19806DB3E325DD996435934FB4EB
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GCategory;

public class GCategorySaveUpdateResponseDTO extends BaseRequestDTO {
    private GCategory gCategory;

    public GCategory getgCategory() {
        return gCategory;
    }

    public void setgCategory(GCategory gCategory) {
        this.gCategory = gCategory;
    }
}
