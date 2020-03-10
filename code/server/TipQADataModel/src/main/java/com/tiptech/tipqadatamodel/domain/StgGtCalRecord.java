// LINT_TAG 648118247FFED786CDEFCD49F27D40CAA5D136DB6F3BE3D91A00C8072C65FD08
package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;
import java.util.Date;

public class StgGtCalRecord extends StgMasterBase {

    private long stgGtCalRecordPk;
    private String toolNum;
    private Date startDate;
    private Date completeDate;
    private Date calDueDate;
    private Date nextCalDate;
    private String endLoginid;
    private String calComplete;
    private String certificateNum;
    private Long ncsn;
    private String calPassFail;
    private Long calRecordMtsn;
    private String calAdjReq;
    private long attachmentGrp;
    private String VNumber;
    private String startedBy;
    private String whoModified;
    private Date dateModified;
    private BigDecimal temperature;
    private BigDecimal humidity;
    private String pmType;
    private String calType;
    private String pmComplete;
    private String siteCode;

    public long getStgGtCalRecordPk() {
        return stgGtCalRecordPk;
    }

    public void setStgGtCalRecordPk(long stgGtCalRecordPk) {
        this.stgGtCalRecordPk = stgGtCalRecordPk;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public Date getStartDate() {
        return startDate;
    }

    public void setStartDate(Date startDate) {
        this.startDate = startDate;
    }

    public Date getCompleteDate() {
        return completeDate;
    }

    public void setCompleteDate(Date completeDate) {
        this.completeDate = completeDate;
    }

    public Date getCalDueDate() {
        return calDueDate;
    }

    public void setCalDueDate(Date calDueDate) {
        this.calDueDate = calDueDate;
    }

    public Date getNextCalDate() {
        return nextCalDate;
    }

    public void setNextCalDate(Date nextCalDate) {
        this.nextCalDate = nextCalDate;
    }

    public String getEndLoginid() {
        return endLoginid;
    }

    public void setEndLoginid(String endLoginid) {
        this.endLoginid = endLoginid;
    }

    public String getCalComplete() {
        return calComplete;
    }

    public void setCalComplete(String calComplete) {
        this.calComplete = calComplete;
    }

    public String getCertificateNum() {
        return certificateNum;
    }

    public void setCertificateNum(String certificateNum) {
        this.certificateNum = certificateNum;
    }

    public Long getNcsn() {
        return ncsn;
    }

    public void setNcsn(Long ncsn) {
        this.ncsn = ncsn;
    }

    public String getCalPassFail() {
        return calPassFail;
    }

    public void setCalPassFail(String calPassFail) {
        this.calPassFail = calPassFail;
    }

    public Long getCalRecordMtsn() {
        return calRecordMtsn;
    }

    public void setCalRecordMtsn(Long calRecordMtsn) {
        this.calRecordMtsn = calRecordMtsn;
    }

    public String getCalAdjReq() {
        return calAdjReq;
    }

    public void setCalAdjReq(String calAdjReq) {
        this.calAdjReq = calAdjReq;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getVNumber() {
        return VNumber;
    }

    public void setVNumber(String VNumber) {
        this.VNumber = VNumber;
    }

    public String getStartedBy() {
        return startedBy;
    }

    public void setStartedBy(String startedBy) {
        this.startedBy = startedBy;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public BigDecimal getTemperature() {
        return temperature;
    }

    public void setTemperature(BigDecimal temperature) {
        this.temperature = temperature;
    }

    public BigDecimal getHumidity() {
        return humidity;
    }

    public void setHumidity(BigDecimal humidity) {
        this.humidity = humidity;
    }

    public String getPmType() {
        return pmType;
    }

    public void setPmType(String pmType) {
        this.pmType = pmType;
    }

    public String getCalType() {
        return calType;
    }

    public void setCalType(String calType) {
        this.calType = calType;
    }

    public String getPmComplete() {
        return pmComplete;
    }

    public void setPmComplete(String pmComplete) {
        this.pmComplete = pmComplete;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }
}
