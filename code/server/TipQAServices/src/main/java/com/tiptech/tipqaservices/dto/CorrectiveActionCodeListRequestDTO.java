// LINT_TAG 1E84CBA15AC60B94354E6903C776868A3B0AFCE059B344B2028A8D9C30E17FA7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author rs
 */
public class CorrectiveActionCodeListRequestDTO extends BaseRequestDTO{
    private String correctCode;
    private String correctLongDesc;
    private String ncTrace;
    private String caTrace;
    private String chTrace;
    private String appliesToFracas;
    private String appliesToSpr;

    public String getCorrectCode() {
        return correctCode;
    }

    public void setCorrectCode(String correctCode) {
        this.correctCode = correctCode;
    }

    public String getCorrectLongDesc() {
        return correctLongDesc;
    }

    public void setCorrectLongDesc(String correctLongDesc) {
        this.correctLongDesc = correctLongDesc;
    }

    public String getNcTrace() {
        return ncTrace;
    }

    public void setNcTrace(String ncTrace) {
        this.ncTrace = ncTrace;
    }

    public String getCaTrace() {
        return caTrace;
    }

    public void setCaTrace(String caTrace) {
        this.caTrace = caTrace;
    }

    public String getChTrace() {
        return chTrace;
    }

    public void setChTrace(String chTrace) {
        this.chTrace = chTrace;
    }

    public String getAppliesToFracas() {
        return appliesToFracas;
    }

    public void setAppliesToFracas(String appliesToFracas) {
        this.appliesToFracas = appliesToFracas;
    }

    public String getAppliesToSpr() {
        return appliesToSpr;
    }

    public void setAppliesToSpr(String appliesToSpr) {
        this.appliesToSpr = appliesToSpr;
    }
    
}
