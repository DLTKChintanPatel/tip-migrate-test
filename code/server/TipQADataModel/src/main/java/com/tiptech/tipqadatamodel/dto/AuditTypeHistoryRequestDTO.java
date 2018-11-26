// LINT_TAG ABF72E1141699604C8F0A61074813F9BC59D69A3BA6F9E692A37C790CB4E5EBD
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
