// LINT_TAG EB275EE326DBEA2D57AC4BB8E92E9FA99812D1036199BA940F7D10B191F836B4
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
