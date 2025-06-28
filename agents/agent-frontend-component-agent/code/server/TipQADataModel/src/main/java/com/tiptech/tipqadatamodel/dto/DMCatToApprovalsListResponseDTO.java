// LINT_TAG 79194CDED202E04F7D9E45994C3BD29E08EBB21DC4F5D27CE2E1C5A114498BE5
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
