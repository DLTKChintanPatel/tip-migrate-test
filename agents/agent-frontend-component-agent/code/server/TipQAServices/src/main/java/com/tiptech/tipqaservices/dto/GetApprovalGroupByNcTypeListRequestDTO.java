/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcApprovals;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class GetApprovalGroupByNcTypeListRequestDTO extends BaseDTO {
    private List<NcApprovals> approvalGroupList;

    public List<NcApprovals> getApprovalGroupList() {
        return approvalGroupList;
    }

    public void setApprovalGroupList(List<NcApprovals> approvalGroupList) {
        this.approvalGroupList = approvalGroupList;
    }
    
}
