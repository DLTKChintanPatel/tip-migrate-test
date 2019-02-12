// LINT_TAG F9DE1650FB3CBD5EC40678336994C231BB97482FECD59A6209234BB294065825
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
