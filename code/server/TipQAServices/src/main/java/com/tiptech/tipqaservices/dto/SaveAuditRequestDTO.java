/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Dhaivat
 */
public class SaveAuditRequestDTO {
    
    private String supplier;
    private String bussinessUnit;
    private long amSn;
    private long inspMtsn;
    private String auditRemarksText;
    private long attachmentGrp;

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getBussinessUnit() {
        return bussinessUnit;
    }

    public void setBussinessUnit(String bussinessUnit) {
        this.bussinessUnit = bussinessUnit;
    }

    public long getAmSn() {
        return amSn;
    }

    public void setAmSn(long amSn) {
        this.amSn = amSn;
    }

    public long getInspMtsn() {
        return inspMtsn;
    }

    public void setInspMtsn(long inspMtsn) {
        this.inspMtsn = inspMtsn;
    }

    public String getAuditRemarksText() {
        return auditRemarksText;
    }

    public void setAuditRemarksText(String auditRemarksText) {
        this.auditRemarksText = auditRemarksText;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }
}
