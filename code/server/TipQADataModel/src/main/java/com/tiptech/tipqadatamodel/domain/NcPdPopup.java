package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class NcPdPopup extends DomainBase  {
    private String businessUnit;
    private String buyersAuth;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date buyersDate;
    private String buyersMemo;
    private String charge;
    private String contact;
    private String creditPo;
    private String disposition1;
    private String disposition2;
    private String itemQty;
    private long lineNumber;
    private String location;
    private String ncLetter;
    private long ncLetterOrd;
    private long ncPdPopupPk;
    private long ncsn;
    @JsonProperty("RStatus")
    private String RStatus;
    private String returnNumber;
    private String suplrAddress1;
    private String suplrAddress2;
    private String suplrAddress3;
    private String suplrAddress4;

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