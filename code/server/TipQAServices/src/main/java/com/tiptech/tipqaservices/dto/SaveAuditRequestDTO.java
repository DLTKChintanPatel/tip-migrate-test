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
    private long auditRemarksMtsn;
    private long auditRemarksAttachMtsn;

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

    public long getAuditRemarksMtsn() {
        return auditRemarksMtsn;
    }

    public void setAuditRemarksMtsn(long auditRemarksMtsn) {
        this.auditRemarksMtsn = auditRemarksMtsn;
    }

    public long getAuditRemarksAttachMtsn() {
        return auditRemarksAttachMtsn;
    }

    public void setAuditRemarksAttachMtsn(long auditRemarksAttachMtsn) {
        this.auditRemarksAttachMtsn = auditRemarksAttachMtsn;
    }

}
