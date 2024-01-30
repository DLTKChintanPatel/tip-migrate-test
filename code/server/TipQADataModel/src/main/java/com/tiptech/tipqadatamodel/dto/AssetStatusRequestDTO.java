/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author SriHarsha
 */
public class AssetStatusRequestDTO extends BaseRequestDTO {

    //private long gtStatusPk;
    private String gtStatusCode;
    private String statusDesc;
    private String preventModUsage;
    private String businessUnit;
    private String preventTransChkOut;
    private String recalcCalDueChkOutEmp;
    private String recalcCalDueChkOutSup;
    private String recalcCalDueTransOut;
    private String status;
    private String preventToolsFromReport;
    private boolean isNew;
    private String preventCalib;

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    /*public long getGtStatusPk() {
        return this.gtStatusPk;
    }

    public void setGtStatusPk(long gtStatusPk) {
        this.gtStatusPk = gtStatusPk;
    }*/

    public String getGtStatusCode() {
        return this.gtStatusCode;
    }

    public void setGtStatusCode(String gtStatusCode) {
        this.gtStatusCode = gtStatusCode;
    }

    public String getStatusDesc() {
        return this.statusDesc;
    }

    public void setStatusDesc(String statusDesc) {
        this.statusDesc = statusDesc;
    }

    public String getPreventModUsage() {
        return this.preventModUsage;
    }

    public void setPreventModUsage(String preventModUsage) {
        this.preventModUsage = preventModUsage;
    }

    public String getBusinessUnit() {
        return this.businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getPreventTransChkOut() {
        return this.preventTransChkOut;
    }

    public void setPreventTransChkOut(String preventTransChkOut) {
        this.preventTransChkOut = preventTransChkOut;
    }

    public String getRecalcCalDueChkOutEmp() {
        return this.recalcCalDueChkOutEmp;
    }

    public void setRecalcCalDueChkOutEmp(String recalcCalDueChkOutEmp) {
        this.recalcCalDueChkOutEmp = recalcCalDueChkOutEmp;
    }

    public String getRecalcCalDueChkOutSup() {
        return this.recalcCalDueChkOutSup;
    }

    public void setRecalcCalDueChkOutSup(String recalcCalDueChkOutSup) {
        this.recalcCalDueChkOutSup = recalcCalDueChkOutSup;
    }

    public String getRecalcCalDueTransOut() {
        return this.recalcCalDueTransOut;
    }

    public void setRecalcCalDueTransOut(String recalcCalDueTransOut) {
        this.recalcCalDueTransOut = recalcCalDueTransOut;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getPreventToolsFromReport() {
        return this.preventToolsFromReport;
    }

    public void setPreventToolsFromReport(String preventToolsFromReport) {
        this.preventToolsFromReport = preventToolsFromReport;
    }

    public String getPreventCalib() {
        return preventCalib;
    }

    public void setPreventCalib(String preventCalib) {
        this.preventCalib = preventCalib;
    }
    
    

}
