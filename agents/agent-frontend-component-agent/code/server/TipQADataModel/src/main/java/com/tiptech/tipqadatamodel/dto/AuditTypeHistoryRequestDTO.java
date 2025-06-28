// LINT_TAG 3E890CF19A8FE6B1A04303C96D7C223AC331C03F57157A9222E93A8B8C1FF03D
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
public class AuditTypeHistoryRequestDTO extends BaseRequestDTO{
    private String auditTypeCode;

    public String getAuditTypeCode() {
        return auditTypeCode;
    }

    public void setAuditTypeCode(String auditTypeCode) {
        this.auditTypeCode = auditTypeCode;
    }
}
