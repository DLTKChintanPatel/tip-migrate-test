// LINT_TAG 65B23660C98BD733EBD0D9D03A72FB99B7CCFA2F41B31F71DE7CA05B2BCC24D8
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
public class UpdateAmTypeToCaTypeRequestDTO extends BaseRequestDTO {
    private CaTypeRelationDTO caType;
    private String auditType;
    private boolean isDeleting;

    public CaTypeRelationDTO getCaType() {
        return caType;
    }

    public void setCaType(CaTypeRelationDTO caType) {
        this.caType = caType;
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
