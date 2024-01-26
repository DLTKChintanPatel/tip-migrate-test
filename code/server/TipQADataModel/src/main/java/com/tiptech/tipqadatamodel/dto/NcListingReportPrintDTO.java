// LINT_TAG 2D12B3FCC252343D4183445D44882059EE85B5EE4377403BE902DA17F6950E5B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author rahman
 */
public class NcListingReportPrintDTO extends BaseDTO {
    private Boolean newGroup;
    private String grouByField;
    private String groupByDesc;
    private String ncPn;
    private String ncStatus;
    private String ncNumber;
    private String businessUnit;
    private String ncSummary;
    private BigDecimal ncQty;
    private String ncPo;
    private String workOrder;
    private String ncWhoResp;
    private Date ncDueDate;
    private BigDecimal ncNCSN;
    private String ncLetter;
    private BigDecimal ncDefectQty;
    private String ncDefectCode;

    public Boolean getNewGroup() {
        return newGroup;
    }

    public void setNewGroup(Boolean newGroup) {
        this.newGroup = newGroup;
    }

    public String getGrouByField() {
        return grouByField;
    }

    public void setGrouByField(String grouByField) {
        this.grouByField = grouByField;
    }

    public String getGroupByDesc() {
        return groupByDesc;
    }

    public void setGroupByDesc(String groupByDesc) {
        this.groupByDesc = groupByDesc;
    }

    public String getNcPn() {
        return ncPn;
    }

    public void setNcPn(String ncPn) {
        this.ncPn = ncPn;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public String getNcNumber() {
        return ncNumber;
    }

    public void setNcNumber(String ncNumber) {
        this.ncNumber = ncNumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getNcSummary() {
        return ncSummary;
    }

    public void setNcSummary(String ncSummary) {
        this.ncSummary = ncSummary;
    }

    public BigDecimal getNcQty() {
        return ncQty;
    }

    public void setNcQty(BigDecimal ncQty) {
        this.ncQty = ncQty;
    }

    public String getNcPo() {
        return ncPo;
    }

    public void setNcPo(String ncPo) {
        this.ncPo = ncPo;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getNcWhoResp() {
        return ncWhoResp;
    }

    public void setNcWhoResp(String ncWhoResp) {
        this.ncWhoResp = ncWhoResp;
    }

    public Date getNcDueDate() {
        return ncDueDate;
    }

    public void setNcDueDate(Date ncDueDate) {
        this.ncDueDate = ncDueDate;
    }

    public BigDecimal getNcNCSN() {
        return ncNCSN;
    }

    public void setNcNCSN(BigDecimal ncNCSN) {
        this.ncNCSN = ncNCSN;
    }

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public BigDecimal getNcDefectQty() {
        return ncDefectQty;
    }

    public void setNcDefectQty(BigDecimal ncDefectQty) {
        this.ncDefectQty = ncDefectQty;
    }

    public String getNcDefectCode() {
        return ncDefectCode;
    }

    public void setNcDefectCode(String ncDefectCode) {
        this.ncDefectCode = ncDefectCode;
    }
}
