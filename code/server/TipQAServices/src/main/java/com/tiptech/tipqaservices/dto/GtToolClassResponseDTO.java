// LINT_TAG DCC6912DE70F69B077713D4C579157EC0FF6C82E55F981F436CEE2E6D9A5BF0A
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
     
    
}
