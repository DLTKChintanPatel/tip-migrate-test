/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcApprovals;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class CreateOrUpdateNcApprovalGroupRequestDTO {
    private List<NcApprovals> ncApprovalsList;
    private String businessUnit;
    private String typeCode;

    public List<NcApprovals> getNcApprovalsList() {
        return ncApprovalsList;
    }

    public void setNcApprovalsList(List<NcApprovals> ncApprovalsList) {
        this.ncApprovalsList = ncApprovalsList;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getTypeCode() {
        return typeCode;
    }

    public void setTypeCode(String typeCode) {
        this.typeCode = typeCode;
    }
    
    
}
