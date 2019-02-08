// LINT_TAG C5B84866D9CCC07F5D95F41D70913A2CC5A10A04FA78CA9852830DE5F376F25
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ChTypeToCause;
import org.springframework.beans.BeanUtils;

public class ChTypeToCauseDTO extends ChTypeToCause {
    private String description;

    public ChTypeToCauseDTO() {
    }

    public ChTypeToCauseDTO(ChTypeToCause chTypeToCause, String description) {
        BeanUtils.copyProperties(chTypeToCause, this);
        this.description = description;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
