// LINT_TAG 75410CCFB5EE3E6C738996BDD0732CF6F47212A29946609CF03B21AFE64E260C
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import jakarta.persistence.Basic;
import jakarta.persistence.Column;
import jakarta.persistence.FetchType;
import jakarta.persistence.Lob;
import java.math.BigDecimal;
import java.sql.Clob;
import java.sql.SQLException;
import java.util.Date;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "STG_NC_DETAIL")
public class StgNcDetail extends StgBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "DETAIL_ID")
    private long detailId;
    @Column(name = "HEADER_ID", nullable = false)
    private long headerId;
    @Column(name = "DETAIL_TYPE", nullable = false, length = 1)
    private String detailType;
    @Column(name = "NC_LETTER", nullable = false, length = 2)
    private String ncLetter;
    @Column(name = "LINE_NUMBER")
    private Long lineNumber;
    @Column(name = "LINE_QTY")
    private BigDecimal lineQty;
    @Column(name = "CAUSE_CODE", length = 3)
    private String causeCode;
    @Column(name = "DISPOSITION", length = 3)
    private String disposition;
    @Column(name = "DEFECT_CODE", length = 8)
    private String defectCode;
    @Column(name = "LOGINID", length = 8)
    private String loginid;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    @Column(name = "NDATE", length = 7)
    private Date ndate;
    @Column(name = "DEFECT_QTY")
    private BigDecimal defectQty;
    @Column(name = "PHYSICAL_QTY")
    private BigDecimal physicalQty;
    @Column(name = "COMPONENT_PN", length = 50)
    private String componentPn;
    @Column(name = "COMPONENT_SN", length = 40)
    private String componentSn;
    @Column(name = "ATTACHMENT_GRP")
    private Long attachmentGrp;
    @Column(name = "PROCESS_CODE", length = 20)
    private String processCode; 
    @Column(name = "REFERENCE_DESIGNATOR", length = 255)
    private String referenceDesignator;
    @Column(name = "CORR_CODE", length = 4)
    private String corrCode;

    @Transient
    private String ncDesc;
    @Transient
    private String correctiveActionDescription;
    @Transient
    private String causeDescription;
    @Transient
    private String dispDescription;
    @Transient
    private String clsCommentsText;

    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name = "NC_DESC", columnDefinition = "CLOB", nullable = true)
    private Clob ncDescClob;

    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name = "CA_DESC", columnDefinition = "CLOB", nullable = true)
    private Clob correctiveActionDescriptionClob;

    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name = "CAUSE_DESC", columnDefinition = "CLOB", nullable = true)
    private Clob causeDescriptionClob;

    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name = "DISP_DESC", columnDefinition = "CLOB", nullable = true)
    private Clob dispDescriptionClob;

    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name = "CLS_COMMENT", columnDefinition = "CLOB", nullable = true)
    private Clob clsCommentsTextClob;

    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "HOST_LAST_IMPORT_DATE", nullable = false, length = 8)
    private Date hostLastImportDate;


    public String getCorrCode() {
        return corrCode;
    }

    public void setCorrCode(String corrCode) {
        this.corrCode = corrCode;
    }

    public long getDetailId() {
        return detailId;
    }

    public void setDetailId(long detailId) {
        this.detailId = detailId;
    }

    public long getHeaderId() {
        return headerId;
    }

    public void setHeaderId(long headerId) {
        this.headerId = headerId;
    }

    public String getDetailType() {
        return detailType;
    }

    public void setDetailType(String detailType) {
        this.detailType = detailType;
    }

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public Long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(Long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public BigDecimal getLineQty() {
        return lineQty;
    }

    public void setLineQty(BigDecimal lineQty) {
        this.lineQty = lineQty;
    }

    public String getCauseCode() {
        return causeCode;
    }

    public void setCauseCode(String causeCode) {
        this.causeCode = causeCode;
    }

    public String getDisposition() {
        return disposition;
    }

    public void setDisposition(String disposition) {
        this.disposition = disposition;
    }

    public String getDefectCode() {
        return defectCode;
    }

    public void setDefectCode(String defectCode) {
        this.defectCode = defectCode;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public Date getNdate() {
        return ndate;
    }

    public void setNdate(Date ndate) {
        this.ndate = ndate;
    }

    public BigDecimal getDefectQty() {
        return defectQty;
    }

    public void setDefectQty(BigDecimal defectQty) {
        this.defectQty = defectQty;
    }

    public BigDecimal getPhysicalQty() {
        return physicalQty;
    }

    public void setPhysicalQty(BigDecimal physicalQty) {
        this.physicalQty = physicalQty;
    }


    public String getComponentPn() {
        return componentPn;
    }

    public void setComponentPn(String componentPn) {
        this.componentPn = componentPn;
    }

    public String getComponentSn() {
        return componentSn;
    }

    public void setComponentSn(String componentSn) {
        this.componentSn = componentSn;
    }

    public Long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(Long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }

    public String getReferenceDesignator() {
        return referenceDesignator;
    }

    public void setReferenceDesignator(String referenceDesignator) {
        this.referenceDesignator = referenceDesignator;
    }

    public String getNcDesc() {
        return ncDesc;
    }

    public void setNcDesc(String ncDesc) throws SQLException {
        this.ncDesc = ncDesc;
        this.ncDescClob = stringToClob(ncDesc);
    }

    public String getCorrectiveActionDescription() {
        return correctiveActionDescription;
    }

    public void setCorrectiveActionDescription(String correctiveActionDescription) throws SQLException {
        this.correctiveActionDescription = correctiveActionDescription;
        this.correctiveActionDescriptionClob = stringToClob(correctiveActionDescription);
    }

    public String getCauseDescription() {
        return causeDescription;
    }

    public void setCauseDescription(String causeDescription) throws SQLException {
        this.causeDescription = causeDescription;
        this.causeDescriptionClob = stringToClob(causeDescription);
    }

    public String getDispDescription() {
        return dispDescription;
    }

    public void setDispDescription(String dispDescription) throws SQLException {
        this.dispDescription = dispDescription;
        this.dispDescriptionClob = stringToClob(dispDescription);
    }

    public String getClsCommentsText() {
        return clsCommentsText;
    }

    public void setClsCommentsText(String clsCommentsText) throws SQLException {
        this.clsCommentsText = clsCommentsText;
        this.clsCommentsTextClob = stringToClob(clsCommentsText);
    }

    public Clob getNcDescClob() {
        return ncDescClob;
    }

    public void setNcDescClob(Clob ncDescClob) throws SQLException {
        this.ncDescClob = ncDescClob;
        this.ncDesc = clobToString(ncDescClob);
    }

    public Clob getCorrectiveActionDescriptionClob() {
        return correctiveActionDescriptionClob;
    }

    public void setCorrectiveActionDescriptionClob(Clob correctiveActionDescriptionClob) throws SQLException {
        this.correctiveActionDescriptionClob = correctiveActionDescriptionClob;
        this.correctiveActionDescription = clobToString(correctiveActionDescriptionClob);
    }

    public Clob getCauseDescriptionClob() {
        return causeDescriptionClob;
    }

    public void setCauseDescriptionClob(Clob causeDescriptionClob) throws SQLException {
        this.causeDescriptionClob = causeDescriptionClob;
        this.causeDescription = clobToString(causeDescriptionClob);
    }

    public Clob getDispDescriptionClob() {
        return dispDescriptionClob;
    }

    public void setDispDescriptionClob(Clob dispDescriptionClob) throws SQLException {
        this.dispDescriptionClob = dispDescriptionClob;
        this.dispDescription = clobToString(dispDescriptionClob);
    }

    public Clob getClsCommentsTextClob() {
        return clsCommentsTextClob;
    }

    public void setClsCommentsTextClob(Clob clsCommentsTextClob) throws SQLException {
        this.clsCommentsTextClob = clsCommentsTextClob;
        this.clsCommentsText = clobToString(clsCommentsTextClob);
    }

    public Date getHostLastImportDate() {
        return hostLastImportDate;
    }

    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
    }

    @Override
    public String toString() {
        return "StgNcDetail{" +
                "detailId=" + detailId +
                ", headerId=" + headerId +
                ", detailType='" + detailType + '\'' +
                ", ncLetter='" + ncLetter + '\'' +
                ", lineNumber=" + lineNumber +
                ", lineQty=" + lineQty +
                ", causeCode='" + causeCode + '\'' +
                ", disposition='" + disposition + '\'' +
                ", defectCode='" + defectCode + '\'' +
                ", loginid='" + loginid + '\'' +
                ", ndate=" + ndate +
                ", defectQty=" + defectQty +
                ", physicalQty=" + physicalQty +
                ", componentPn='" + componentPn + '\'' +
                ", componentSn='" + componentSn + '\'' +
                ", attachmentGrp=" + attachmentGrp +
                ", processCode='" + processCode + '\'' +
                ", referenceDesignator='" + referenceDesignator + '\'' +
                ", corrCode='" + corrCode + '\'' +
                ", ncDesc='" + ncDesc + '\'' +
                ", correctiveActionDescription='" + correctiveActionDescription + '\'' +
                ", causeDescription='" + causeDescription + '\'' +
                ", dispDescription='" + dispDescription + '\'' +
                ", clsCommentsText='" + clsCommentsText + '\'' +
                ", ncDescClob=" + ncDescClob +
                ", correctiveActionDescriptionClob=" + correctiveActionDescriptionClob +
                ", causeDescriptionClob=" + causeDescriptionClob +
                ", dispDescriptionClob=" + dispDescriptionClob +
                ", clsCommentsTextClob=" + clsCommentsTextClob +
                '}';
    }
}