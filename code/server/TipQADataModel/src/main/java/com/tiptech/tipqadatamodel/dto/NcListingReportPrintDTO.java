// LINT_TAG 955478EDF559F8B2C86D07947D456A88DB7A5C036DF3E366C57CB08AE9736BBE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

/**
 *
 * @author rahman
 */
public class NcListingReportPrintDTO extends BaseDTO {
    private String grouByField;
    private String groupByDesc;
    private String ncPn;
    private String ncStatus;
    private String ncNumber;
    private String businessUnit;
    private String ncSummary;
    private String ncQty;
    private String ncPo;
    private String workOrder;
    private String ncWhoResp;
    private Date ncDueDate;
    private String ncNCSN;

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

    public String getNcQty() {
        return ncQty;
    }

    public void setNcQty(String ncQty) {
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

    public String getNcNCSN() {
        return ncNCSN;
    }

    public void setNcNCSN(String ncNCSN) {
        this.ncNCSN = ncNCSN;
    }
}
