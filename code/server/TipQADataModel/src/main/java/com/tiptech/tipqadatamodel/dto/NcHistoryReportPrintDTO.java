// LINT_TAG C14A97CE8900FEA86FD8C139E3146F8D1E046A4817F8BD0F9090C6351E758A4D

package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;

public class NcHistoryReportPrintDTO {
    private String ncnumber;
    private String ncPn;
    private BigDecimal ncQtyNc;
    private String ncSummary;
    private Date dateCreated;
    private String supplierName;
    private String ncStatus;
    private Date dueDate;
    private String groupByValue;
    private String ncSupplier;
    private Boolean partGroup;

    public String getNcnumber() {
        return ncnumber;
    }

    public void setNcnumber(String ncnumber) {
        this.ncnumber = ncnumber;
    }

    public String getNcPn() {
        return ncPn;
    }

    public void setNcPn(String ncPn) {
        this.ncPn = ncPn;
    }

    public BigDecimal getNcQtyNc() {
        return ncQtyNc;
    }

    public void setNcQtyNc(BigDecimal ncQtyNc) {
        this.ncQtyNc = ncQtyNc;
    }

    public String getNcSummary() {
        return ncSummary;
    }

    public void setNcSummary(String ncSummary) {
        this.ncSummary = ncSummary;
    }

    public Date getDateCreated() {
        return dateCreated;
    }

    public void setDateCreated(Date dateCreated) {
        this.dateCreated = dateCreated;
    }

    public String getSupplierName() {
        return supplierName;
    }

    public void setSupplierName(String supplierName) {
        this.supplierName = supplierName;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public Date getDueDate() {
        return dueDate;
    }

    public void setDueDate(Date dueDate) {
        this.dueDate = dueDate;
    }

    public String getGroupByValue() {
        return groupByValue;
    }

    public void setGroupByValue(String groupByValue) {
        this.groupByValue = groupByValue;
    }

    public String getNcSupplier() {
        return ncSupplier;
    }

    public void setNcSupplier(String ncSupplier) {
        this.ncSupplier = ncSupplier;
    }

    public Boolean getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(Boolean partGroup) {
        this.partGroup = partGroup;
    }
}
