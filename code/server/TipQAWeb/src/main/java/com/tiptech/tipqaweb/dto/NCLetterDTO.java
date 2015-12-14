package com.tiptech.tipqaweb.dto;

import java.math.BigDecimal;
import java.util.List;

public class NCLetterDTO {

    private String ncNumber;
    private long ncQtyNc;
    private String ncStatus;
    private String ncWhoResp;
    private String ncLetter;
    private long lineQty;
    private long defectQty;
    private String defLongDesc;
    private String processCode;
    private String processDesc;
    private String defectLocation;
    private String dispPn;
    private String dispPnSn;
    private String referenceDesignator;
    private long childDocNcsn;
    private BigDecimal costOfQuality;
    private String disposition;
    private String disLongDesc;
    private String causeCode;
    private String causeLongDesc;
    private String detailTaskPlanReq;
    private long physicalQty;
    private long dispMtsn;
    private long closeMtsn;
    private long attachmentGrp;
    private long ncLineClsPk;
    private List<String> serialNumbers;

    public String getNcNumber() {
        return ncNumber;
    }

    public void setNcNumber(String ncNumber) {
        this.ncNumber = ncNumber;
    }

    public long getNcQtyNc() {
        return ncQtyNc;
    }

    public void setNcQtyNc(long ncQtyNc) {
        this.ncQtyNc = ncQtyNc;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public String getNcWhoResp() {
        return ncWhoResp;
    }

    public void setNcWhoResp(String ncWhoResp) {
        this.ncWhoResp = ncWhoResp;
    }

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public long getLineQty() {
        return lineQty;
    }

    public void setLineQty(long lineQty) {
        this.lineQty = lineQty;
    }

    public long getDefectQty() {
        return defectQty;
    }

    public void setDefectQty(long defectQty) {
        this.defectQty = defectQty;
    }

    public String getDefLongDesc() {
        return defLongDesc;
    }

    public void setDefLongDesc(String defLongDesc) {
        this.defLongDesc = defLongDesc;
    }

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }

    public String getProcessDesc() {
        return processDesc;
    }

    public void setProcessDesc(String processDesc) {
        this.processDesc = processDesc;
    }

    public String getDefectLocation() {
        return defectLocation;
    }

    public void setDefectLocation(String defectLocation) {
        this.defectLocation = defectLocation;
    }

    public String getDispPn() {
        return dispPn;
    }

    public void setDispPn(String dispPn) {
        this.dispPn = dispPn;
    }

    public String getDispPnSn() {
        return dispPnSn;
    }

    public void setDispPnSn(String dispPnSn) {
        this.dispPnSn = dispPnSn;
    }

    public String getReferenceDesignator() {
        return referenceDesignator;
    }

    public void setReferenceDesignator(String referenceDesignator) {
        this.referenceDesignator = referenceDesignator;
    }

    public long getChildDocNcsn() {
        return childDocNcsn;
    }

    public void setChildDocNcsn(long childDocNcsn) {
        this.childDocNcsn = childDocNcsn;
    }

    public BigDecimal getCostOfQuality() {
        return costOfQuality;
    }

    public void setCostOfQuality(BigDecimal costOfQuality) {
        this.costOfQuality = costOfQuality;
    }

    public String getDisposition() {
        return disposition;
    }

    public void setDisposition(String disposition) {
        this.disposition = disposition;
    }

    public String getDisLongDesc() {
        return disLongDesc;
    }

    public void setDisLongDesc(String disLongDesc) {
        this.disLongDesc = disLongDesc;
    }

    public String getCauseCode() {
        return causeCode;
    }

    public void setCauseCode(String causeCode) {
        this.causeCode = causeCode;
    }

    public String getCauseLongDesc() {
        return causeLongDesc;
    }

    public void setCauseLongDesc(String causeLongDesc) {
        this.causeLongDesc = causeLongDesc;
    }

    public String getDetailTaskPlanReq() {
        return detailTaskPlanReq;
    }

    public void setDetailTaskPlanReq(String detailTaskPlanReq) {
        this.detailTaskPlanReq = detailTaskPlanReq;
    }

    public long getPhysicalQty() {
        return physicalQty;
    }

    public void setPhysicalQty(long physicalQty) {
        this.physicalQty = physicalQty;
    }

    public long getDispMtsn() {
        return dispMtsn;
    }

    public void setDispMtsn(long dispMtsn) {
        this.dispMtsn = dispMtsn;
    }

    public long getCloseMtsn() {
        return closeMtsn;
    }

    public void setCloseMtsn(long closeMtsn) {
        this.closeMtsn = closeMtsn;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public long getNcLineClsPk() {
        return ncLineClsPk;
    }

    public void setNcLineClsPk(long ncLineClsPk) {
        this.ncLineClsPk = ncLineClsPk;
    }

    public List<String> getSerialNumbers() {
        return serialNumbers;
    }

    public void setSerialNumbers(List<String> serialNumbers) {
        this.serialNumbers = serialNumbers;
    }

}
