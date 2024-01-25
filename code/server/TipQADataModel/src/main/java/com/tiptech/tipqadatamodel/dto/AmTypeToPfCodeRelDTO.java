package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AmTypeToPfCodeRel;

public class AmTypeToPfCodeRelDTO extends AmTypeToPfCodeRel {
    private String description;
    private String pfCodeStaus;

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getPfCodeStaus() {
        return pfCodeStaus;
    }

    public void setPfCodeStaus(String pfCodeStaus) {
        this.pfCodeStaus = pfCodeStaus;
    }
}
