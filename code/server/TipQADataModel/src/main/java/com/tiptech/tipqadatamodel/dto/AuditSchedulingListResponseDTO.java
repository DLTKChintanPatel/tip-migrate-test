/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AmRecord;

/**
 *
 * @author Dhaivat
 */
public class AuditSchedulingListResponseDTO {
    private AmRecord auditRecord;
    private String supplierName;
    private String customerName;
    private String assignToFullName;
    private String toBeAuditedFullName;

    public AmRecord getAuditRecord() {
        return auditRecord;
    }

    public void setAuditRecord(AmRecord auditRecord) {
        this.auditRecord = auditRecord;
    }

    public String getSupplierName() {
        return supplierName;
    }

    public void setSupplierName(String supplierName) {
        this.supplierName = supplierName;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public String getAssignToFullName() {
        return assignToFullName;
    }

    public void setAssignToFullName(String assignToFullName) {
        this.assignToFullName = assignToFullName;
    }

    public String getToBeAuditedFullName() {
        return toBeAuditedFullName;
    }

    public void setToBeAuditedFullName(String toBeAuditedFullName) {
        this.toBeAuditedFullName = toBeAuditedFullName;
    }
    
    
}
