// LINT_TAG 3878BEC8081A1B68DBED112E23BE43D0F9F93A04A95973B9D426356EECFDCBE8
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
public class AmTypeToCommCritAuditListRequestDTO extends BaseRequestDTO{
    private String auditType;
    private String description;

    public String getAuditType() {
        return auditType;
    }

    public void setAuditType(String auditType) {
        this.auditType = auditType;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
