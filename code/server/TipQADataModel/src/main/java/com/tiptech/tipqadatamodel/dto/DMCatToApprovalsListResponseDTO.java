// LINT_TAG 7741F8BFA409E29CE71B0452D1C9E4DF0B770ED88BD4BB22ECF912795B4893B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.DmCatToAprovals;
import java.util.List;


public class DMCatToApprovalsListResponseDTO extends BaseDTO {

    private List<DmCatToAprovals> dmCatToAprovalsList;

    public DMCatToApprovalsListResponseDTO() {
    }

    public List<DmCatToAprovals> getDmCatToAprovalsList() {
        return dmCatToAprovalsList;
    }

    public void setDmCatToAprovalsList(List<DmCatToAprovals> dmCatToAprovalsList) {
        this.dmCatToAprovalsList = dmCatToAprovalsList;
    }
}
