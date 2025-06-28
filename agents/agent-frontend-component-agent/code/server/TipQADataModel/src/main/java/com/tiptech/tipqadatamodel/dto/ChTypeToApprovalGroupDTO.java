// LINT_TAG 430A099D10163052779E1B51959B5ACCBDD3EB7F9725BDBDEDA02F39AC13EF10
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ChApprovals;
import org.springframework.beans.BeanUtils;

public class ChTypeToApprovalGroupDTO extends ChApprovals{
    private String description;

    public ChTypeToApprovalGroupDTO(ChApprovals chApprovals, String description) {
        BeanUtils.copyProperties(chApprovals, this);
        this.description = description;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
