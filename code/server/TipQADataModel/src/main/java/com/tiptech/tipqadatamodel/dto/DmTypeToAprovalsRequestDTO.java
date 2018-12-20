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
public class DmTypeToAprovalsRequestDTO {

    private String dmTypeCode;
    
    private String businessUnit;

    private List<DmTypeToAprovals> dmTypeToAprovalsList;

    public String getDmTypeCode() {
        return dmTypeCode;
    }

    public void setDmTypeCode(String dmTypeCode) {
        this.dmTypeCode = dmTypeCode;
    }

    public List<DmTypeToAprovals> getDmTypeToAprovalsList() {
        return dmTypeToAprovalsList;
    }

    public void setDmTypeToAprovalsList(List<DmTypeToAprovals> dmTypeToAprovalsList) {
        this.dmTypeToAprovalsList = dmTypeToAprovalsList;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    
}
