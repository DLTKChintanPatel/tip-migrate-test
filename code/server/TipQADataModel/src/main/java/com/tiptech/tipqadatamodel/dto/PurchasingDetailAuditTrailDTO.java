// LINT_TAG 92F317587A2B7DCB9C89C1BFB9CE977AC9FC7D8AC6375A05F98FEA91A9C4833A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RiPoLineItemAudit;
import java.util.Date;

/**
 *
 * @author mob
 */
public class PurchasingDetailAuditTrailDTO extends BaseDTO {
    private long revision;
    private String revisedBy;
    private Date dateRevised;
    private String routeCode;
    private String planningStatus;
    private String inspRequired;

    public PurchasingDetailAuditTrailDTO(RiPoLineItemAudit item) {
        this.revision = item.getRevision();
        this.revisedBy = item.getWhoModified();
        this.dateRevised = item.getDateModified();
        this.routeCode = item.getRouteCodeSn();
        this.planningStatus = item.getPlanningStatus();
        this.inspRequired = item.getInspRequired();
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public String getRouteCode() {
        return routeCode;
    }

    public void setRouteCode(String routeCode) {
        this.routeCode = routeCode;
    }

    public String getPlanningStatus() {
        return planningStatus;
    }

    public void setPlanningStatus(String planningStatus) {
        this.planningStatus = planningStatus;
    }

    public String isInspRequired() {
        return inspRequired;
    }

    public void setInspRequired(String inspRequired) {
        this.inspRequired = inspRequired;
    }
    
}
