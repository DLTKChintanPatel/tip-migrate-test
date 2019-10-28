// LINT_TAG C0325AFAC9C72811C57DD27E6D27DFBC92F8C885E33F94547CD311BE4FED924E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class CaToChRelationDTO {
    private long casn;
    private String canumber;
    private String caType;
    private String chnumber;
    private String chStatus;
    private String chWhoResp;
    private String businessUnit;
    private Date chDateCreat;
    private long chsn;

    public long getCasn() {
        return casn;
    }

    public void setCasn(long casn) {
        this.casn = casn;
    }

    public String getCanumber() {
        return canumber;
    }

    public void setCanumber(String canumber) {
        this.canumber = canumber;
    }

    public String getCaType() {
        return caType;
    }

    public void setCaType(String caType) {
        this.caType = caType;
    }

    public String getChnumber() {
        return chnumber;
    }

    public void setChnumber(String chnumber) {
        this.chnumber = chnumber;
    }

    public String getChStatus() {
        return chStatus;
    }

    public void setChStatus(String chStatus) {
        this.chStatus = chStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Date getChDateCreat() {
        return chDateCreat;
    }

    public void setChDateCreat(Date chDateCreat) {
        this.chDateCreat = chDateCreat;
    }

    public long getChsn() {
        return chsn;
    }

    public void setChsn(long chsn) {
        this.chsn = chsn;
    }

    public String getChWhoResp() {
        return chWhoResp;
    }

    public void setChWhoResp(String chWhoResp) {
        this.chWhoResp = chWhoResp;
    }
}
