// LINT_TAG F781F96CDBCE7683444CC5A9C3BF8DD8C227CD6B323A6F8AC6DB38A2CA1BD67E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;


public class CaHistoryReportPrintDTO {
    
    private String canumber;
    private String caPn;
    private BigDecimal caQtyNc;
    private String caSummary;
    private Date dateModified;
    private String caStatus;
    private String caSupplier;
    private String supplierName;

    public String getCanumber() {
        return canumber;
    }

    public void setCanumber(String canumber) {
        this.canumber = canumber;
    }

    public String getCaPn() {
        return caPn;
    }

    public void setCaPn(String caPn) {
        this.caPn = caPn;
    }

    public BigDecimal getCaQtyNc() {
        return caQtyNc;
    }

    public void setCaQtyNc(BigDecimal caQtyNc) {
        this.caQtyNc = caQtyNc;
    }

    public String getCaSummary() {
        return caSummary;
    }

    public void setCaSummary(String caSummary) {
        this.caSummary = caSummary;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getCaStatus() {
        return caStatus;
    }

    public void setCaStatus(String caStatus) {
        this.caStatus = caStatus;
    }

    public String getCaSupplier() {
        return caSupplier;
    }

    public void setCaSupplier(String caSupplier) {
        this.caSupplier = caSupplier;
    }

    public String getSupplierName() {
        return supplierName;
    }

    public void setSupplierName(String supplierName) {
        this.supplierName = supplierName;
    }

}
