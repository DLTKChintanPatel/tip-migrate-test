package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AmTypeToPfCodeRel;

public class AmTypeToPfCodeRelDTO extends AmTypeToPfCodeRel {
    private String description;

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
