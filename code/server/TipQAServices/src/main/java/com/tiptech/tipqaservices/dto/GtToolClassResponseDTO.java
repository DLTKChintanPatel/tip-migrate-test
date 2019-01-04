// LINT_TAG 8D25DF8B97DF5287FB3BB03AA8AC9346FCFD4E56182027512127D889B484C241
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author SriHarsha
 */
public class GtToolClassResponseDTO  extends BaseDTO {
   private String toolClass;
   private String toolClassDesc;
   private String status;
    private String businessUnit;

    public String getToolClass() {
        return toolClass;
    }

    public void setToolClass(String toolClass) {
        this.toolClass = toolClass;
    }

    public String getToolClassDesc() {
        return toolClassDesc;
    }

    public void setToolClassDesc(String toolClassDesc) {
        this.toolClassDesc = toolClassDesc;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
     
    
}
