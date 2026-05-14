// LINT_TAG 5CCCE0902755FFF46437B900D74777186C898A2793116E37A5AB259C2F26DE40
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Basic;
import jakarta.persistence.Column;
import jakarta.persistence.FetchType;
import jakarta.persistence.Lob;
import javax.sql.rowset.serial.SerialBlob;
import java.math.BigDecimal;
import java.sql.Blob;
import java.sql.Clob;
import java.sql.SQLException;
import java.util.Arrays;
import java.util.Date;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "STG_GT_CAL_RECORD")
public class StgGtCalRecord extends StgMasterBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "STG_GT_CAL_RECORD_ID")
    private long stgGtCalRecordId;
    @Column(name = "TOOL_NUM", length = 32)
    private String toolNum;
    @Column(name = "START_DATE", length = 7)
    private Date startDate;
    @Column(name = "COMPLETE_DATE", length = 7)
    private Date completeDate;
    @Column(name = "CAL_DUE_DATE", length = 7)
    private Date calDueDate;
    @Column(name = "NEXT_CAL_DATE", length = 7)
    private Date nextCalDate;
    @Column(name = "END_LOGINID", length = 8)
    private String endLoginid;
    @Column(name = "CAL_COMPLETE", nullable = false, length = 1)
    private String calComplete;
    @Column(name = "CERTIFICATE_NUM", length = 60)
    private String certificateNum;
    @Column(name = "NCSN")
    private Long ncsn;
    @Column(name = "CAL_PASS_FAIL", length = 1)
    private String calPassFail;
    @Transient
    private String calRecordMemoText;
    @Column(name = "CAL_ADJ_REQ", length = 1)
    private String calAdjReq;

    @Column(name = "ATTACHMENT_FILE_NAME", length = 100)
    private String attachmentFileName;
    @Transient
    private byte[] fileAttachment;
    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name = "FILE_ATTACHMENT", columnDefinition = "BLOB", nullable = true)
    private Blob fileAttachmentBlob;

    @Column(name = "V_NUMBER", length = 30)
    private String vNumber;
    @Column(name = "STARTED_BY", length = 8)
    private String startedBy;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @Column(name = "DATE_MODIFIED", length = 7)
    private Date dateModified;
    @Column(name = "PM_TYPE", length = 15)
    private String pmType;
    @Column(name = "TEMPERATURE")
    private BigDecimal temperature;
    @Column(name = "HUMIDITY")
    private BigDecimal humidity;
    @Column(name = "CAL_TYPE", nullable = false, length = 1)
    private String calType;
    @Column(name = "PM_COMPLETE", nullable = false, length = 1)
    private String pmComplete;
    @Column(name = "SITE_CODE", length = 15)
    private String siteCode;

    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name = "CAL_RECORD_MEMO_TEXT", columnDefinition = "CLOB", nullable = true)
    private Clob calRecordMemoTextClob;

    public long getStgGtCalRecordId() {
        return stgGtCalRecordId;
    }

    public void setStgGtCalRecordId(long stgGtCalRecordId) {
        this.stgGtCalRecordId = stgGtCalRecordId;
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

    public String getCalRecordMemoText() {
        return calRecordMemoText;
    }

    public void setCalRecordMemoText(String calRecordMemoText) {
        this.calRecordMemoText = calRecordMemoText;
    }

    public String getCalAdjReq() {
        return calAdjReq;
    }

    public void setCalAdjReq(String calAdjReq) {
        this.calAdjReq = calAdjReq;
    }

    public String getAttachmentFileName() {
        return attachmentFileName;
    }

    public void setAttachmentFileName(String attachmentFileName) {
        this.attachmentFileName = attachmentFileName;
    }

    public byte[] getFileAttachment() {
        return fileAttachment;
    }

    public void setFileAttachment(byte[] fileAttachment) throws SQLException {
        if (fileAttachment != null) {
            this.fileAttachment = fileAttachment;
            this.fileAttachmentBlob = new SerialBlob(fileAttachment);
        }
    }

    public String getvNumber() {
        return vNumber;
    }

    public void setvNumber(String vNumber) {
        this.vNumber = vNumber;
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

    public String getPmType() {
        return pmType;
    }

    public void setPmType(String pmType) {
        this.pmType = pmType;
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

    public Clob getCalRecordMemoTextClob() {
        return calRecordMemoTextClob;
    }

    public void setCalRecordMemoTextClob(Clob calRecordMemoTextClob) throws SQLException {
        this.calRecordMemoTextClob = calRecordMemoTextClob;
        this.calRecordMemoText = clobToString(calRecordMemoTextClob);
    }

    public Blob getFileAttachmentBlob() {
        return fileAttachmentBlob;
    }

    public void setFileAttachmentBlob(Blob fileAttachmentBlob) throws SQLException {
        if (fileAttachmentBlob == null || fileAttachmentBlob.length() == 0) {
            this.fileAttachmentBlob = null;
        } else {
            this.fileAttachment = fileAttachmentBlob.getBytes(1, (int) fileAttachmentBlob.length());
            this.fileAttachmentBlob = fileAttachmentBlob;
        }
    }

    @Override
    public String toString() {
        return "StgGtCalRecord{" +
                "stgGtCalRecordId=" + stgGtCalRecordId +
                ", toolNum='" + toolNum + '\'' +
                ", startDate=" + startDate +
                ", completeDate=" + completeDate +
                ", calDueDate=" + calDueDate +
                ", nextCalDate=" + nextCalDate +
                ", endLoginid='" + endLoginid + '\'' +
                ", calComplete='" + calComplete + '\'' +
                ", certificateNum='" + certificateNum + '\'' +
                ", ncsn=" + ncsn +
                ", calPassFail='" + calPassFail + '\'' +
                ", calRecordMemoText='" + calRecordMemoText + '\'' +
                ", calAdjReq='" + calAdjReq + '\'' +
                ", attachmentFileName='" + attachmentFileName + '\'' +
                ", fileAttachment=" + Arrays.toString(fileAttachment) +
                ", fileAttachmentBlob=" + fileAttachmentBlob +
                ", vNumber='" + vNumber + '\'' +
                ", startedBy='" + startedBy + '\'' +
                ", whoModified='" + whoModified + '\'' +
                ", dateModified=" + dateModified +
                ", pmType='" + pmType + '\'' +
                ", temperature=" + temperature +
                ", humidity=" + humidity +
                ", calType='" + calType + '\'' +
                ", pmComplete='" + pmComplete + '\'' +
                ", siteCode='" + siteCode + '\'' +
                ", calRecordMemoTextClob=" + calRecordMemoTextClob +
                '}';
    }
}