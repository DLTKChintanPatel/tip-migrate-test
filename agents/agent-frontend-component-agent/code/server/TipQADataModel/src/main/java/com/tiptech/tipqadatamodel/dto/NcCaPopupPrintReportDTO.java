package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class NcCaPopupPrintReportDTO {
    private String ncLetter;

    private String mfgPurchDate;
    private String caReq;
    private String caStatus;
    private String caNumber;
    private String effectivity;
    private String mfgPurch;
    private String qaSupvr;

    private String qaSupvrDate;
    private String respDept;
    private String respForImpl;
    private String wcCode;

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public String getCaReq() {
        return caReq;
    }

    public void setCaReq(String caReq) {
        this.caReq = caReq;
    }

    public String getCaStatus() {
        return caStatus;
    }

    public void setCaStatus(String caStatus) {
        this.caStatus = caStatus;
    }

    public String getCaNumber() {
        return caNumber;
    }

    public void setCaNumber(String caNumber) {
        this.caNumber = caNumber;
    }

    public String getEffectivity() {
        return effectivity;
    }

    public void setEffectivity(String effectivity) {
        this.effectivity = effectivity;
    }

    public String getMfgPurch() {
        return mfgPurch;
    }

    public void setMfgPurch(String mfgPurch) {
        this.mfgPurch = mfgPurch;
    }

    public String getQaSupvr() {
        return qaSupvr;
    }

    public void setQaSupvr(String qaSupvr) {
        this.qaSupvr = qaSupvr;
    }

    public String getRespDept() {
        return respDept;
    }

    public void setRespDept(String respDept) {
        this.respDept = respDept;
    }

    public String getRespForImpl() {
        return respForImpl;
    }

    public void setRespForImpl(String respForImpl) {
        this.respForImpl = respForImpl;
    }

    public String getWcCode() {
        return wcCode;
    }

    public void setWcCode(String wcCode) {
        this.wcCode = wcCode;
    }

    public String getMfgPurchDate() {
        return mfgPurchDate;
    }

    public void setMfgPurchDate(String mfgPurchDate) {
        this.mfgPurchDate = mfgPurchDate;
    }

    public String getQaSupvrDate() {
        return qaSupvrDate;
    }

    public void setQaSupvrDate(String qaSupvrDate) {
        this.qaSupvrDate = qaSupvrDate;
    }
}
