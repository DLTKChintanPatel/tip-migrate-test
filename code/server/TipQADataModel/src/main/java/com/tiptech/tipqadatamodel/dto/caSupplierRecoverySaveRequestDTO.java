// LINT_TAG 7281CADA286A380C85C8D0DEB0FC361B139C828C38B70BCD6770CD4413C58414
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
    private CaSuprecPopDetailDTO supplierRecoveryDataRecord;
    private long casn;
    private String caLetter;
    private String businessUnit;
    private boolean isDeleting;

    public CaSuprecPopHeader getCaSupplierRecoveryPopupData() {
        return caSupplierRecoveryPopupData;
    }

    public void setCaSupplierRecoveryPopupData(CaSuprecPopHeader caSupplierRecoveryPopupData) {
        this.caSupplierRecoveryPopupData = caSupplierRecoveryPopupData;
    }

    public CaSuprecPopDetailDTO getSupplierRecoveryDataRecord() {
        return supplierRecoveryDataRecord;
    }

    public void setSupplierRecoveryDataRecord(CaSuprecPopDetailDTO supplierRecoveryDataRecord) {
        this.supplierRecoveryDataRecord = supplierRecoveryDataRecord;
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
    
}
