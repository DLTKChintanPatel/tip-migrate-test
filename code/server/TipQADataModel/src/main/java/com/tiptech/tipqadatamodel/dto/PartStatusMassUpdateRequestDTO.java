/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 * author: jmc
 */
public class PartStatusMassUpdateRequestDTO {
    private List<PartStatusSaveRequestDTO> partStatusRecords;
    private String businessUnit;
    private String masterBusinessUnit;
    private String activateOutboundPoRouting;
    private String loginId;

    public PartStatusMassUpdateRequestDTO() {
    }

    public List<PartStatusSaveRequestDTO> getPartStatusRecords() {
        return partStatusRecords;
    }

    public void setPartStatusRecords(List<PartStatusSaveRequestDTO> partStatusRecords) {
        this.partStatusRecords = partStatusRecords;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getMasterBusinessUnit() {
        return masterBusinessUnit;
    }

    public void setMasterBusinessUnit(String masterBusinessUnit) {
        this.masterBusinessUnit = masterBusinessUnit;
    }

    public String getActivateOutboundPoRouting() {
        return activateOutboundPoRouting;
    }

    public void setActivateOutboundPoRouting(String activateOutboundPoRouting) {
        this.activateOutboundPoRouting = activateOutboundPoRouting;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

   
                 
}
