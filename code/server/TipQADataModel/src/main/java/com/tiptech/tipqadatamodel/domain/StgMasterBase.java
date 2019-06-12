// LINT_TAG B6630B31ED61307F97638F70F320E05D5AE3491ECD5C7DAC1423EC2605B70DAB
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
public class StgMasterBase extends StgBase {

    private String businessUnit;
    private String rStatus;
    private String transType;
    private Date hostLastModifiedDate;
    private Date hostLastImportDate;
    private String hostMrpType;
    private String hostOrganization;
    private Boolean errorCode;
    private Clob errorMsg;

    public StgMasterBase() {
        super();
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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
    
    
}
