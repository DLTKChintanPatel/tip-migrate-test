// LINT_TAG 9ECA66AE961CF10D07226818A5C15AD282C921F64D003BAE030850330FA8DF94
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ChTypeToProgramCode;
import org.springframework.beans.BeanUtils;

public class ChTypeToProgramCodeDTO extends ChTypeToProgramCode {
    private String description;

    public ChTypeToProgramCodeDTO(ChTypeToProgramCode chTypeToProgramCode, String description) {
        BeanUtils.copyProperties(chTypeToProgramCode, this);
        this.description = description;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
