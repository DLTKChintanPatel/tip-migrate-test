package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "NC_CLS_POPUP")
public class NcClsPopup extends DomainBase  {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "NC_CLS_POPUP_PK")
    private long ncClsPopupPk;
    @Column(name = "NCSN", nullable = false)
    private long ncsn;
    @Column(name = "NC_LETTER", nullable = false, length = 2)
    private String ncLetter;
    @Column(name = "NC_LETTER_ORD")
    private long ncLetterOrd;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "LINE_NUMBER", nullable = false)
    private long lineNumber;
    @Column(name = "CLOSE_COMMENTS", length = 255)
    private String closeComments;
    @Column(name = "CLOSEOUT", nullable = false, length = 1)
    private String closeOut;
    @Column(name = "ENG_RELEASE", length = 15)
    private String engRelease;
    @Column(name = "INSP", length = 21)
    private String insp;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "INSP_DATE", length = 8)
    private Date inspDate;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "L_I_C_DATE", length = 8)
    private Date licDate;
    @Column(name = "LINE_ITEM_CMPLT", length = 8)
    private String lineItemCmplt;
    @Column(name = "MFG", length = 20)
    private String mfg;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "MFG_DATE", length = 8)
    private Date mfgDate;
    @Column(name = "PARTS_BY_MRB", length = 20)
    private String partsByMrb;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "PBM_DATE", length = 8)
    private Date pbmDate;
    @Column(name = "PHYSICAL_QTY")
    private BigDecimal physicalQty;
    @Column(name = "QTY", length = 5)
    private String qty;
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String rStatus;
    @Column(name = "RELOAD_TABLES", nullable = false, length = 1)
    private String reloadTables;
    @Column(name = "RESUB_REV_REQ", length = 8)
    private String resubRevReq;
    @Column(name = "SERIALIZED", nullable = false, length = 1)
    private String serialized;

    //non-db field
    @Transient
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