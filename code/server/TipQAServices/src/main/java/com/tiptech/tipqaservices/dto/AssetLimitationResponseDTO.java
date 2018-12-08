// LINT_TAG 31B483DA370977554E656E91468805125FD2B8C38A479BD73C360AFDA8510FEB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtToolLimitations;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author SriHarsha
 */
public class AssetLimitationResponseDTO extends BaseDTO {
    
    private String toolLimitationCode;
     private String toolLimitationDesc;
     private String businessUnit;
     private String status;
     
     
     
    /*private List<GtToolLimitations> gtToolLimitationsList;
    private GtToolLimitations gtToolLimitations;

    public List<GtToolLimitations> getGtToolLimitationsList() {
        return gtToolLimitationsList;
    }

    public void setGtToolLimitationsList(List<GtToolLimitations> gtToolLimitationsList) {
        this.gtToolLimitationsList = gtToolLimitationsList;
    }

    public GtToolLimitations getGtToolLimitations() {
        return gtToolLimitations;
    }

    public void setGtToolLimitations(GtToolLimitations gtToolLimitations) {
        this.gtToolLimitations = gtToolLimitations;
    }*/

    public String getToolLimitationCode() {
        return toolLimitationCode;
    }

    public void setToolLimitationCode(String toolLimitationCode) {
        this.toolLimitationCode = toolLimitationCode;
    }

    public String getToolLimitationDesc() {
        return toolLimitationDesc;
    }

    public void setToolLimitationDesc(String toolLimitationDesc) {
        this.toolLimitationDesc = toolLimitationDesc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

}
