/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.DmTypeToAprovals;
import java.util.List;

/**
 *
 * @author Vinod Odapally
 */
public class DmTypeToAprovalsResponseDTO extends BaseDTO {

    private List<DmTypeToAprovals> dmTypeToAprovalsList;

    public List<DmTypeToAprovals> getDmTypeToAprovalsList() {
        return dmTypeToAprovalsList;
    }

    public void setDmTypeToAprovalsList(List<DmTypeToAprovals> dmTypeToAprovalsList) {
        this.dmTypeToAprovalsList = dmTypeToAprovalsList;
    }

}
