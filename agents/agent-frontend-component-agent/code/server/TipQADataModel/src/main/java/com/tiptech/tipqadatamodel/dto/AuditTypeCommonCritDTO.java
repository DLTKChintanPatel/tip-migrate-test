/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

/**
 *
 * @author pkk
 */
public class AuditTypeCommonCritDTO {
    private long amAuditToCritPk;
    private String auditTypeCode;
    private String critCode;
    private String critDesc;
    private Long critCodeOrder;
    private String businessUnit;
    private String origBusinessUnit;
    private String RStatus;
    private Date dateModified;
    private String whoModified;
    
    public AuditTypeCommonCritDTO() {}
    
    public AuditTypeCommonCritDTO(long amAuditToCritPk, String auditTypeCode, String critCode, String critDesc, Long critCodeOrder, String businessUnit, String origBusinessUnit, String RStatus, Date dateModified, String whoModified) {
        this.amAuditToCritPk = amAuditToCritPk;
        this.auditTypeCode = auditTypeCode;
        this.critCode = critCode;
        this.critDesc = critDesc;
        this.critCodeOrder = critCodeOrder;
        this.businessUnit = businessUnit;
        this.origBusinessUnit = origBusinessUnit;
        this.RStatus = RStatus;
        this.dateModified = dateModified;
        this.whoModified = whoModified;
    }

    public long getAmAuditToCritPk() {
        return amAuditToCritPk;
    }

    public void setAmAuditToCritPk(long amAuditToCritPk) {
        this.amAuditToCritPk = amAuditToCritPk;
    }

    public String getAuditTypeCode() {
        return auditTypeCode;
    }

    public void setAuditTypeCode(String auditTypeCode) {
        this.auditTypeCode = auditTypeCode;
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public String getCritDesc() {
        return critDesc;
    }

    public void setCritDesc(String critDesc) {
        this.critDesc = critDesc;
    }

    public Long getCritCodeOrder() {
        return critCodeOrder;
    }

    public void setCritCodeOrder(Long critCodeOrder) {
        this.critCodeOrder = critCodeOrder;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

}
