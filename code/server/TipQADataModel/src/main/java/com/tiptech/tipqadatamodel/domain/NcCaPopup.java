package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;



@Entity
@Table(name = "NC_CA_POPUP")
public class NcCaPopup extends DomainBase  {
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "NC_CA_POPUP_PK")
    private long ncCaPopupPk;
    @Column(name = "NC_LETTER", nullable = false, length = 2)
    private String ncLetter;
    @Column(name = "NCSN", nullable = false)
    private long ncsn;
    @Column(name = "NC_LETTER_ORD")
    private long ncLetterOrd;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "MFG_PURCH_DATE", length = 7)
    private Date mfgPurchDate;
    @JsonProperty("RStatus")
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String RStatus;
    @Column(name = "CA_REQ", nullable = false, length = 1)
    private String caReq;
    @Column(name = "CA_STATUS", length = 3)
    private String caStatus;
    @Column(name = "CANUMBER", length = 19)
    private String caNumber;
    @Column(name = "EFFECTIVITY", length = 12)
    private String effectivity;
    @Column(name = "MFG_PURCH", length = 8)
    private String mfgPurch;
    @Column(name = "QA_SUPVR", length = 8)
    private String qaSupvr;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "QA_SUPVR_DATE", length = 7)
    private Date qaSupvrDate;
    @Column(name = "RESP_DEPT", length = 10)
    private String respDept;
    @Column(name = "RESP_FOR_IMPL", length = 30)
    private String respForImpl;
    @Column(name = "WC_CODE", length = 30)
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

    public Date getQaSupvrDate() {
        return qaSupvrDate;
    }

    public void setQaSupvrDate(Date qaSupvrDate) {
        this.qaSupvrDate = qaSupvrDate;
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