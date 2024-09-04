package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;

public class NcDisPopupPrintReportDTO {
    private long ncDisPopupPk;
    private long ncsn;
    private String ncLetter;
    private long lineNumber;
    private String sketchReq;
    private String desChgReq;
    private String majorMinor;
    private String COQ;
    private String WOReq;
    private String WONumber;
    private String specNumber;
    private String paraNumber;
    private String partsByMrb;
    private Date TDate;
    private String toolOrderReq;
    private String RStatus;
    private String code;
    private BigDecimal hours;
    private BigDecimal cost;
    private Long mtsn;
    private String attachmentPath;
    private String whoModified;
    private Date dateModified;
    private Long ncLetterOrd;
    private String engOrder;
    private String RFactor;
    private String businessUnit;
    private Long popupId;

    //Non db field
    private String letterAndLine;

    private String line;




    public long getNcDisPopupPk() { return this.ncDisPopupPk; }

    public void setNcDisPopupPk(long ncDisPopupPk) {
        this.ncDisPopupPk = ncDisPopupPk;
    }
    public long getNcsn() {
        return this.ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }
    public String getNcLetter() {
        return this.ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }
    public long getLineNumber() {
        return this.lineNumber;
    }

    public void setLineNumber(long lineNumber) {
        this.lineNumber = lineNumber;
    }
    public String getSketchReq() {
        return this.sketchReq;
    }

    public void setSketchReq(String sketchReq) {
        this.sketchReq = sketchReq;
    }
    public String getDesChgReq() {
        return this.desChgReq;
    }

    public void setDesChgReq(String desChgReq) {
        this.desChgReq = desChgReq;
    }
    public String getMajorMinor() {
        return this.majorMinor;
    }

    public void setMajorMinor(String majorMinor) {
        this.majorMinor = majorMinor;
    }
    public String getCOQ() {
        return this.COQ;
    }

    public void setCOQ(String COQ) {
        this.COQ = COQ;
    }
    public String getWOReq() {
        return this.WOReq;
    }

    public void setWOReq(String WOReq) {
        this.WOReq = WOReq;
    }
    public String getWONumber() {
        return this.WONumber;
    }

    public void setWONumber(String WONumber) {
        this.WONumber = WONumber;
    }
    public String getSpecNumber() {
        return this.specNumber;
    }

    public void setSpecNumber(String specNumber) {
        this.specNumber = specNumber;
    }
    public String getParaNumber() {
        return this.paraNumber;
    }

    public void setParaNumber(String paraNumber) {
        this.paraNumber = paraNumber;
    }
    public String getPartsByMrb() {
        return this.partsByMrb;
    }

    public void setPartsByMrb(String partsByMrb) {
        this.partsByMrb = partsByMrb;
    }
    public Date getTDate() {
        return this.TDate;
    }

    public void setTDate(Date TDate) {
        this.TDate = TDate;
    }
    public String getToolOrderReq() {
        return this.toolOrderReq;
    }

    public void setToolOrderReq(String toolOrderReq) {
        this.toolOrderReq = toolOrderReq;
    }
    public String getRStatus() {
        return this.RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }
    public String getCode() {
        return this.code;
    }

    public void setCode(String code) {
        this.code = code;
    }
    public BigDecimal getHours() {
        return this.hours;
    }

    public void setHours(BigDecimal hours) {
        this.hours = hours;
    }
    public BigDecimal getCost() {
        return this.cost;
    }

    public void setCost(BigDecimal cost) {
        this.cost = cost;
    }
    public Long getMtsn() {
        return this.mtsn;
    }

    public void setMtsn(Long mtsn) {
        this.mtsn = mtsn;
    }
    public String getAttachmentPath() {
        return this.attachmentPath;
    }

    public void setAttachmentPath(String attachmentPath) {
        this.attachmentPath = attachmentPath;
    }
    public String getWhoModified() {
        return this.whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }
    public Date getDateModified() {
        return this.dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }
    public Long getNcLetterOrd() {
        return this.ncLetterOrd;
    }

    public void setNcLetterOrd(Long ncLetterOrd) {
        this.ncLetterOrd = ncLetterOrd;
    }
    public String getEngOrder() {
        return this.engOrder;
    }

    public void setEngOrder(String engOrder) {
        this.engOrder = engOrder;
    }
    public String getRFactor() {
        return this.RFactor;
    }

    public void setRFactor(String RFactor) {
        this.RFactor = RFactor;
    }
    public String getBusinessUnit() {
        return this.businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getLetterAndLine() { return letterAndLine; }

    public void setLetterAndLine(String letterAndLine) { this.letterAndLine = letterAndLine; }

    public Long getPopupId() {
        return popupId;
    }

    public void setPopupId(Long popupId) {
        this.popupId = popupId;
    }

    public String getLine() {
        return line;
    }

    public void setLine(String line) {
        this.line = line;
    }
}