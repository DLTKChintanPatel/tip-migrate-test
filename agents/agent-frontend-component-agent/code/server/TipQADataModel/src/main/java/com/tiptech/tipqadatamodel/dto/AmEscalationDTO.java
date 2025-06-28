// LINT_TAG B4306F1344F522CCA83EA29F1E4B777EC68A75F856A33FFF46424F5A5704A6E0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

/**
 *
 * @author Paul
 */
public class AmEscalationDTO {

    private Long amRecordPk;
    private Long amsn;
    private String auditStatus;
    private String auditType;
    private Date nextEscDate;
    private String lastEscLoginid;
    private String businessUnit;

    public AmEscalationDTO() {
    }

    public Long getAmRecordPk() {
        return amRecordPk;
    }

    public void setAmRecordPk(Long amRecordPk) {
        this.amRecordPk = amRecordPk;
    }

    public Long getAmsn() {
        return amsn;
    }

    public void setAmsn(Long amsn) {
        this.amsn = amsn;
    }

    public String getAuditStatus() {
        return auditStatus;
    }

    public void setAuditStatus(String auditStatus) {
        this.auditStatus = auditStatus;
    }

    public String getAuditType() {
        return auditType;
    }

    public void setAuditType(String auditType) {
        this.auditType = auditType;
    }

    public Date getNextEscDate() {
        return nextEscDate;
    }

    public void setNextEscDate(Date nextEscDate) {
        this.nextEscDate = nextEscDate;
    }

    public String getLastEscLoginid() {
        return lastEscLoginid;
    }

    public void setLastEscLoginid(String lastEscLoginid) {
        this.lastEscLoginid = lastEscLoginid;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

}
