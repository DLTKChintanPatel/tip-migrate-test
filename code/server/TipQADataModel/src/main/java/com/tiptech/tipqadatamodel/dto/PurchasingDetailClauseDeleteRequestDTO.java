/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author pkk
 */
public class PurchasingDetailClauseDeleteRequestDTO extends BaseDTO {
    private String rStatus;
    private String businessUnit;
    private String masterBusinessUnit;
    private String loginId;
    private long riPoLineItemClausePk;

     public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }
    
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getMasterBusinessUnit() {
        return masterBusinessUnit;
    }

    public void setMasterBusinessUnit(String masterBusinessUnit) {
        this.masterBusinessUnit = masterBusinessUnit;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public long getRiPoLineItemClausePk() {
        return riPoLineItemClausePk;
    }

    public void setRiPoLineItemClausePk(long riPoLineItemClausePk) {
        this.riPoLineItemClausePk = riPoLineItemClausePk;
    }
    
}
