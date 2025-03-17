package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

public class NcClsPopup extends DomainBase  {
    private long ncClsPopupPk;
    private long ncsn;
    private String ncLetter;
    private long ncLetterOrd;
    private String businessUnit;
    private long lineNumber;
    private String closeComments;
    private String closeOut;
    private String engRelease;
    private String insp;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date inspDate;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date licDate;
    private String lineItemCmplt;
    private String mfg;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date mfgDate;
    private String partsByMrb;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date pbmDate;
    private BigDecimal physicalQty;
    private String qty;
    private String rStatus;
    private String reloadTables;
    private String resubRevReq;
    private String serialized;

    //non-db field
    private String ncLetterAndLineNumber;

    public long getNcClsPopupPk() {
        return ncClsPopupPk;
    }

    public void setNcClsPopupPk(long ncClsPopupPk) {
        this.ncClsPopupPk = ncClsPopupPk;
    }

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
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

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public String getCloseComments() {
        return closeComments;
    }

    public void setCloseComments(String closeComments) {
        this.closeComments = closeComments;
    }

    public String getCloseOut() {
        return closeOut;
    }

    public void setCloseOut(String closeOut) {
        this.closeOut = closeOut;
    }

    public String getEngRelease() {
        return engRelease;
    }

    public void setEngRelease(String engRelease) {
        this.engRelease = engRelease;
    }

    public String getInsp() {
        return insp;
    }

    public void setInsp(String insp) {
        this.insp = insp;
    }

    public Date getInspDate() {
        return inspDate;
    }

    public void setInspDate(Date inspDate) {
        this.inspDate = inspDate;
    }

    public Date getLicDate() {
        return licDate;
    }

    public void setLicDate(Date licDate) {
        this.licDate = licDate;
    }

    public String getLineItemCmplt() {
        return lineItemCmplt;
    }

    public void setLineItemCmplt(String lineItemCmplt) {
        this.lineItemCmplt = lineItemCmplt;
    }

    public String getMfg() {
        return mfg;
    }

    public void setMfg(String mfg) {
        this.mfg = mfg;
    }

    public Date getMfgDate() {
        return mfgDate;
    }

    public void setMfgDate(Date mfgDate) {
        this.mfgDate = mfgDate;
    }

    public String getPartsByMrb() {
        return partsByMrb;
    }

    public void setPartsByMrb(String partsByMrb) {
        this.partsByMrb = partsByMrb;
    }

    public Date getPbmDate() {
        return pbmDate;
    }

    public void setPbmDate(Date pbmDate) {
        this.pbmDate = pbmDate;
    }

    public BigDecimal getPhysicalQty() {
        return physicalQty;
    }

    public void setPhysicalQty(BigDecimal physicalQty) {
        this.physicalQty = physicalQty;
    }

    public String getQty() {
        return qty;
    }

    public void setQty(String qty) {
        this.qty = qty;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public String getReloadTables() {
        return reloadTables;
    }

    public void setReloadTables(String reloadTables) {
        this.reloadTables = reloadTables;
    }

    public String getResubRevReq() {
        return resubRevReq;
    }

    public void setResubRevReq(String resubRevReq) {
        this.resubRevReq = resubRevReq;
    }

    public String getSerialized() {
        return serialized;
    }

    public void setSerialized(String serialized) {
        this.serialized = serialized;
    }

    public String getNcLetterAndLineNumber() {
        return ncLetterAndLineNumber;
    }

    public void setNcLetterAndLineNumber(String ncLetterAndLineNumber) {
        this.ncLetterAndLineNumber = ncLetterAndLineNumber;
    }
}
