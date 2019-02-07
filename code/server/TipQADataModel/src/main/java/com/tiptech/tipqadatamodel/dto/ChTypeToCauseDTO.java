// LINT_TAG CC0C05A4CB402E58EB43B9818486FFEFF883AC0C05F5692004CA7FFD85D3A398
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
