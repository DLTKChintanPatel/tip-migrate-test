package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;



public class NcCaPopup extends DomainBase  {
    private String businessUnit;
    private long ncCaPopupPk;
    private String ncLetter;
    private long ncsn;
    private long ncLetterOrd;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date mfgPurchDate;
    @JsonProperty("RStatus")
    private String RStatus;
    private String caReq;
    private String caStatus;
    private String caNumber;
    private String effectivity;
    private String mfgPurch;
    private String qaSupvr;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date qaSupvrhDate;
    private String respDept;
    private String respForImpl;
    private String wcCode;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getNcCaPopupPk() {
        return ncCaPopupPk;
    }

    public void setNcCaPopupPk(long ncCaPopupPk) {
        this.ncCaPopupPk = ncCaPopupPk;
    }

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public long getNcLetterOrd() {
        return ncLetterOrd;
    }

    public void setNcLetterOrd(long ncLetterOrd) {
        this.ncLetterOrd = ncLetterOrd;
    }

    public Date getMfgPurchDate() {
        return mfgPurchDate;
    }

    public void setMfgPurchDate(Date mfgPurchDate) {
        this.mfgPurchDate = mfgPurchDate;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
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

    public Date getQaSupvrhDate() {
        return qaSupvrhDate;
    }

    public void setQaSupvrhDate(Date qaSupvrhDate) {
        this.qaSupvrhDate = qaSupvrhDate;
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
}
