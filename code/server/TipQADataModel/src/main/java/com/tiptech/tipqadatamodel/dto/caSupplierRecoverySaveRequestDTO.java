// LINT_TAG 73DA4FF3BECB43DBAC0334F69861F32EAA1613A3483A36300A46387424BD2CE6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CaSuprecPopHeader;

/**
 *
 * @author mwi
 */
public class caSupplierRecoverySaveRequestDTO {
    private CaSuprecPopHeader caSupplierRecoveryPopupData;
    private CaSuprecPopDetailDTO supplierRecoveryDetailRecord;
    private long casn;
    private String caLetter;
    private String businessUnit;
    private boolean isDeleting;
    private boolean isItemRemarksModified;
    private boolean isSummaryRemarksModified;
    private String summaryRemarks;
    private String itemSpecificRemarks;

    public CaSuprecPopHeader getCaSupplierRecoveryPopupData() {
        return caSupplierRecoveryPopupData;
    }

    public void setCaSupplierRecoveryPopupData(CaSuprecPopHeader caSupplierRecoveryPopupData) {
        this.caSupplierRecoveryPopupData = caSupplierRecoveryPopupData;
    }

    public CaSuprecPopDetailDTO getSupplierRecoveryDetailRecord() {
        return supplierRecoveryDetailRecord;
    }

    public void setSupplierRecoveryDetailRecord(CaSuprecPopDetailDTO supplierRecoveryDetailRecord) {
        this.supplierRecoveryDetailRecord = supplierRecoveryDetailRecord;
    }

    public long getCasn() {
        return casn;
    }

    public void setCasn(long casn) {
        this.casn = casn;
    }

    public String getCaLetter() {
        return caLetter;
    }

    public void setCaLetter(String caLetter) {
        this.caLetter = caLetter;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }  

    public boolean isIsItemRemarksModified() {
        return isItemRemarksModified;
    }

    public void setIsItemRemarksModified(boolean isItemRemarksModified) {
        this.isItemRemarksModified = isItemRemarksModified;
    }

    public boolean isIsSummaryRemarksModified() {
        return isSummaryRemarksModified;
    }

    public void setIsSummaryRemarksModified(boolean isSummaryRemarksModified) {
        this.isSummaryRemarksModified = isSummaryRemarksModified;
    }

    public String getSummaryRemarks() {
        return summaryRemarks;
    }

    public void setSummaryRemarks(String summaryRemarks) {
        this.summaryRemarks = summaryRemarks;
    }

    public String getItemSpecificRemarks() {
        return itemSpecificRemarks;
    }

    public void setItemSpecificRemarks(String itemSpecificRemarks) {
        this.itemSpecificRemarks = itemSpecificRemarks;
    }
    
}
