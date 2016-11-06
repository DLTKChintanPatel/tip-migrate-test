/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author mob
 */
public class GtToolCriticalityResponseDTO extends BaseDTO {
    
    private String toolCriticalityCode;
    private String toolCriticalityDesc;
    private Short priority;
    private boolean isDefault;

    public String getToolCriticalityCode() {
        return toolCriticalityCode;
    }

    public void setToolCriticalityCode(String toolCriticalityCode) {
        this.toolCriticalityCode = toolCriticalityCode;
    }

    public String getToolCriticalityDesc() {
        return toolCriticalityDesc;
    }

    public void setToolCriticalityDesc(String toolCriticalityDesc) {
        this.toolCriticalityDesc = toolCriticalityDesc;
    }

    public Short getPriority() {
        return priority;
    }

    public void setPriority(Short priority) {
        this.priority = priority;
    }

    public boolean isIsDefault() {
        return isDefault;
    }

    public void setIsDefault(boolean isDefault) {
        this.isDefault = isDefault;
    }
    
}
