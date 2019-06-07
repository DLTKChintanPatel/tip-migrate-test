// LINT_TAG 3D080907467AF1766F15C1E0C5D3116255A29D8681A2E80E1CB33818728A07B0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.sql.Clob;
import java.util.Date;

/**
 *
 * @author mob
 */
public class StgCommCode extends StgBase {
    
    private long commCodeId;
    private String businessUnit;
    private String commRefNum;
    private String commDesc;
    private String rStatus;
    private String transType;
    private Date hostLastModifiedDate;
    private Date hostLastImportDate;
    private String hostMrpType;
    private String hostOrganization;
    private Boolean errorCode;
    private Clob errorMsg;

    public StgCommCode() {
        super();
    }

    public StgCommCode(long commCodeId, String businessUnit, String commRefNum, String commDesc, String rStatus, String transType) {
        this.commCodeId = commCodeId;
        this.businessUnit = businessUnit;
        this.commRefNum = commRefNum;
        this.commDesc = commDesc;
        this.rStatus = rStatus;
        this.transType = transType;
    }

    public long getCommCodeId() {
        return commCodeId;
    }

    public void setCommCodeId(long commCodeId) {
        this.commCodeId = commCodeId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }

    public String getCommDesc() {
        return commDesc;
    }

    public void setCommDesc(String commDesc) {
        this.commDesc = commDesc;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public String getTransType() {
        return transType;
    }

    public void setTransType(String transType) {
        this.transType = transType;
    }

    public Date getHostLastModifiedDate() {
        return hostLastModifiedDate;
    }

    public void setHostLastModifiedDate(Date hostLastModifiedDate) {
        this.hostLastModifiedDate = hostLastModifiedDate;
    }

    public Date getHostLastImportDate() {
        return hostLastImportDate;
    }

    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
    }

    public String getHostMrpType() {
        return hostMrpType;
    }

    public void setHostMrpType(String hostMrpType) {
        this.hostMrpType = hostMrpType;
    }

    public String getHostOrganization() {
        return hostOrganization;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
    }

    public Boolean getErrorCode() {
        return errorCode;
    }

    public void setErrorCode(Boolean errorCode) {
        this.errorCode = errorCode;
    }

    public Clob getErrorMsg() {
        return errorMsg;
    }

    public void setErrorMsg(Clob errorMsg) {
        this.errorMsg = errorMsg;
    }

    @Override
    public String toString() {
        return "StgCommCode{" + "commCodeId=" + commCodeId + ", businessUnit=" + businessUnit + ", commRefNum=" + commRefNum + ", commDesc=" + commDesc + ", rStatus=" + rStatus + ", transType=" + transType + ", hostLastModifiedDate=" + hostLastModifiedDate + ", hostLastImportDate=" + hostLastImportDate + ", hostMrpType=" + hostMrpType + ", hostOrganization=" + hostOrganization + ", errorCode=" + errorCode + ", errorMsg=" + errorMsg + '}';
    }
    
}
