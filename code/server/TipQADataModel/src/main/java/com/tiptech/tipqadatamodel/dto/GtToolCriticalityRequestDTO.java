// LINT_TAG B00C34B24936DBC0BBC01B7A6808195D79E4CB1512F37EB562EC584116614885
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author SriHarsha
 */
public class GtToolCriticalityRequestDTO extends BaseDTO{

    private String toolCriticalityCode;
    private String toolCriticalityDesc;
    private long priority;
    private String status;
    private String isDefault;
    private String businessUnit;
    private boolean isNew;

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

    public long getPriority() {
        return priority;
    }

    public void setPriority(long priority) {
        this.priority = priority;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getIsDefault() {
        return isDefault;
    }

    public void setIsDefault(String isDefault) {
        this.isDefault = isDefault;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    
    
}
