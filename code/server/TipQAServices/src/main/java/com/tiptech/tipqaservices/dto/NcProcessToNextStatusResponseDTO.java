/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Dhaivat
 */
public class NcProcessToNextStatusResponseDTO extends BaseDTO{
    private Nonconform ncRecord;
    private Boolean isCreateApprovalGroup;

    public Nonconform getNcRecord() {
        return ncRecord;
    }

    public void setNcRecord(Nonconform ncRecord) {
        this.ncRecord = ncRecord;
    }

    public Boolean getIsCreateApprovalGroup() {
        return isCreateApprovalGroup;
    }

    public void setIsCreateApprovalGroup(Boolean isCreateApprovalGroup) {
        this.isCreateApprovalGroup = isCreateApprovalGroup;
    }
      
}
