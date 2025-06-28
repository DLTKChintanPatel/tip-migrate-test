// LINT_TAG 835DA7FEFEDD6AF370AB67211B8AA1E5BCF796C4436B7C882DDA056BBE033BC3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class UpdateAmTypeToCommCritRequestDTO extends BaseRequestDTO{
    private AmTypeToCommCritDTO criteriaCode;
    private String auditType;
    private boolean isDeleting;

    public AmTypeToCommCritDTO getCriteriaCode() {
        return criteriaCode;
    }

    public void setCriteriaCode(AmTypeToCommCritDTO criteriaCode) {
        this.criteriaCode = criteriaCode;
    }

    public String getAuditType() {
        return auditType;
    }

    public void setAuditType(String auditType) {
        this.auditType = auditType;
    }

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }
}
