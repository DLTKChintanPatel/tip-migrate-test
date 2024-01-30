// LINT_TAG A75C9B6E5CDA4A914393966D13D72684694A76168A9D844E08F36BE34F0B60A2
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
public class AmTypeToCommCritListRequestDTO extends BaseRequestDTO{
    private String auditType;

    public AmTypeToCommCritListRequestDTO() {
    }

    public AmTypeToCommCritListRequestDTO(String auditType) {
        this.auditType = auditType;
    }

    public String getAuditType() {
        return auditType;
    }

    public void setAuditType(String auditType) {
        this.auditType = auditType;
    }
}
