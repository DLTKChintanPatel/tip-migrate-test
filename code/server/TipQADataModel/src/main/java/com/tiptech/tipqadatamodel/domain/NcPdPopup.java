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
@Table(name = "NC_PD_POPUP")
public class NcPdPopup extends DomainBase  {
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "BUYERS_AUTH", length = 24)
    private String buyersAuth;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "BUYERS_DATE", length = 8)
    private Date buyersDate;
    @Column(name = "BUYERS_MEMO", length = 16)
    private String buyersMemo;
    @Column(name = "CHARGE", length = 10)
    private String charge;
    @Column(name = "CONTACT", length = 23)
    private String contact;
    @Column(name = "CREDIT_PO", length = 10)
    private String creditPo;
    @Column(name = "DISPOSITION1", length = 26)
    private String disposition1;
    @Column(name = "DISPOSITION2", length = 26)
    private String disposition2;
    @Column(name = "ITEM_QTY", length = 5)
    private String itemQty;
    @Column(name = "LINE_NUMBER", nullable = false)
    private long lineNumber;
    @Column(name = "LOCATION", length = 13)
    private String location;
    @Column(name = "NC_LETTER", length = 2)
    private String ncLetter;
    @Column(name = "NC_LETTER_ORD")
    private long ncLetterOrd;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "NC_PD_POPUP_PK")
    private long ncPdPopupPk;
    @Column(name = "NCSN", nullable = false)
    private long ncsn;
    @JsonProperty("RStatus")
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String RStatus;
    @Column(name = "RETURN_NUMBER", length = 23)
    private String returnNumber;
    @Column(name = "SUPLR_ADDRESS1", length = 27)
    private String suplrAddress1;
    @Column(name = "SUPLR_ADDRESS2", length = 27)
    private String suplrAddress2;
    @Column(name = "SUPLR_ADDRESS3", length = 27)
    private String suplrAddress3;
    @Column(name = "SUPLR_ADDRESS4", length = 27)
    private String suplrAddress4;

    @Transient
    private String letterAndLine;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getBuyersAuth() {
        return buyersAuth;
    }

    public void setBuyersAuth(String buyersAuth) {
        this.buyersAuth = buyersAuth;
    }

    public Date getBuyersDate() {
        return buyersDate;
    }

    public void setBuyersDate(Date buyersDate) {
        this.buyersDate = buyersDate;
    }

    public String getBuyersMemo() {
        return buyersMemo;
    }

    public void setBuyersMemo(String buyersMemo) {
        this.buyersMemo = buyersMemo;
    }

    public String getCharge() {
        return charge;
    }

    public void setCharge(String charge) {
        this.charge = charge;
    }

    public String getContact() {
        return contact;
    }

    public void setContact(String contact) {
        this.contact = contact;
    }

    public String getCreditPo() {
        return creditPo;
    }

    public void setCreditPo(String creditPo) {
        this.creditPo = creditPo;
    }

    public String getDisposition1() {
        return disposition1;
    }

    public void setDisposition1(String disposition1) {
        this.disposition1 = disposition1;
    }

    public String getDisposition2() {
        return disposition2;
    }

    public void setDisposition2(String disposition2) {
        this.disposition2 = disposition2;
    }

    public String getItemQty() {
        return itemQty;
    }

    public void setItemQty(String itemQty) {
        this.itemQty = itemQty;
    }

    public long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public long getNcLetterOrd() {
        return ncLetterOrd;
    }

    public void setNcLetterOrd(long ncLetterOrd) {
        this.ncLetterOrd = ncLetterOrd;
    }

    public long getNcPdPopupPk() {
        return ncPdPopupPk;
    }

    public void setNcPdPopupPk(long ncPdPopupPk) {
        this.ncPdPopupPk = ncPdPopupPk;
    }

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getReturnNumber() {
        return returnNumber;
    }

    public void setReturnNumber(String returnNumber) {
        this.returnNumber = returnNumber;
    }

    public String getSuplrAddress1() {
        return suplrAddress1;
    }

    public void setSuplrAddress1(String suplrAddress1) {
        this.suplrAddress1 = suplrAddress1;
    }

    public String getSuplrAddress2() {
        return suplrAddress2;
    }

    public void setSuplrAddress2(String suplrAddress2) {
        this.suplrAddress2 = suplrAddress2;
    }

    public String getSuplrAddress3() {
        return suplrAddress3;
    }

    public void setSuplrAddress3(String suplrAddress3) {
        this.suplrAddress3 = suplrAddress3;
    }

    public String getSuplrAddress4() {
        return suplrAddress4;
    }

    public void setSuplrAddress4(String suplrAddress4) {
        this.suplrAddress4 = suplrAddress4;
    }

    public String getLetterAndLine() {
        return letterAndLine;
    }

    public void setLetterAndLine(String letterAndLine) {
        this.letterAndLine = letterAndLine;
    }
}