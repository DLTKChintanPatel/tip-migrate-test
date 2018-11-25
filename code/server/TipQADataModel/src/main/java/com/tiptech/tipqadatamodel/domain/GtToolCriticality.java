// LINT_TAG 3405F17522FFA2C4216038F7726EBF9FBF414A8DFFF95A9A7A60EAA07753269E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

/**
 *
 * @author mob
 */
public class GtToolCriticality extends DomainBase {
    private long gtToolCriticalityPk;
    private String toolCriticalityCode;
    private String toolCriticalityDesc;
    private long priority;
    private String RStatus;
    private String isDefault;
    private String businessUnit;

    public GtToolCriticality() {
    }

    public long getGtToolCriticalityPk() {
        return gtToolCriticalityPk;
    }

    public void setGtToolCriticalityPk(long gtToolCriticalityPk) {
        this.gtToolCriticalityPk = gtToolCriticalityPk;
    }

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

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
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

}
