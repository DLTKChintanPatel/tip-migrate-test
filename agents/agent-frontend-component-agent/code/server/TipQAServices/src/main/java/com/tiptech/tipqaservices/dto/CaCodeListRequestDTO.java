// LINT_TAG E2E35DFC22B050519B6D1A01AE5CA905D55B1BCBE0C673DAC448D70A83CE38C5
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class CaCodeListRequestDTO extends BaseRequestDTO {

    private long GCaCodePk;
    private String correctCode;
    private String correctLongDesc;
    private String ncTrace;
    private String caTrace;
    @JsonProperty("RStatus")
    private String RStatus;
    private String businessUnit;
    private String chTrace;
    private String appliesToFracas;
    private String appliesToSpr;

    public long getGCaCodePk() {
        return this.GCaCodePk;
    }
    
    public void setGCaCodePk(long GCaCodePk) {
        this.GCaCodePk = GCaCodePk;
    }
    public String getCorrectCode() {
        return this.correctCode;
    }
    
    public void setCorrectCode(String correctCode) {
        this.correctCode = correctCode;
    }
    public String getCorrectLongDesc() {
        return this.correctLongDesc;
    }
    
    public void setCorrectLongDesc(String correctLongDesc) {
        this.correctLongDesc = correctLongDesc;
    }
    public String getNcTrace() {
        return this.ncTrace;
    }
    
    public void setNcTrace(String ncTrace) {
        this.ncTrace = ncTrace;
    }
    public String getCaTrace() {
        return this.caTrace;
    }
    
    public void setCaTrace(String caTrace) {
        this.caTrace = caTrace;
    }
    public String getRStatus() {
        return this.RStatus;
    }
    
    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }
    public String getBusinessUnit() {
        return this.businessUnit;
    }
    
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    public String getChTrace() {
        return this.chTrace;
    }
    
    public void setChTrace(String chTrace) {
        this.chTrace = chTrace;
    }
    public String getAppliesToFracas() {
        return this.appliesToFracas;
    }
    
    public void setAppliesToFracas(String appliesToFracas) {
        this.appliesToFracas = appliesToFracas;
    }
    public String getAppliesToSpr() {
        return this.appliesToSpr;
    }
    
    public void setAppliesToSpr(String appliesToSpr) {
        this.appliesToSpr = appliesToSpr;
    }
}


