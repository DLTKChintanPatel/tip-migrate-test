// LINT_TAG D133D603232136E824CD8FB5414CACE60B8DAC076965ECD679B4652E6E461132
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import jakarta.persistence.Lob;
import java.sql.Clob;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author mob
 */
@Entity
@Table(name = "G_TRANSACT_LOG")
public class GTransactLog extends DomainBase {
 
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "TRANSACT_ID")
    private long transactId;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "TRANSACT_DATE", nullable = false)
    private Date transactDate;
    @Column(name = "LOGINID", nullable = false, length = 8)
    private String loginId;
    @Column(name = "BUSINESS_UNIT", length = 3)
    private String businessUnit;

    @Lob
    @Column(name = "REQUEST")
    private Clob request;

    @Lob
    @Column(name = "RESPONSE")
    private Clob response;
    @Column(name = "OPERATION", nullable = false, length = 255)
    private String operation;
    @Column(name = "USER_TYPE", nullable = false, length = 20)
    private String userType;
    @Column(name = "SOURCE_KEY", length = 255)
    private String sourceKey;
    @Column(name = "V_NUMBER", length = 30)
    private String vNumber;
    @Column(name = "SITE_CODE", length = 15)
    private String siteCode;
    @Column(name = "MODULE_TYPE", length = 5)
    private String moduleType;
    @Column(name = "SEQUENCE_NUMBER")
    private long sequenceNumber;
    @Column(name = "REVISION", length = 10)
    private String revision;
    @Column(name = "EVENT_TYPE", length = 20)
    private String eventType;
    @Column(name = "FORM", length = 40)
    private String form;
    @Column(name = "FILENAME", length = 255)
    private String filename;
    @Column(name = "YEAR_MONTH", length = 41)
    private String yearMonth;
    @Column(name = "AT_SN")
    private long atSn;
    @Column(name = "EXPORT_LICENSE", length = 20)
    private String exportLicense;
    @Column(name = "EXPORT_DATE_VALID")
    private Date exportDateValid;
    @Column(name = "EXPORT_CLASSIFICATION_US", length = 50)
    private String exportClassificationUs;
    @Column(name = "EXPORT_CLASSIFICATION_UK", length = 60)
    private String exportClassificationUk;
    @Column(name = "CONNECTION_IP", length = 45)
    private String connectionIp;
    @Column(name = "PROPRIETARY", length = 1)
    private String proprietary;
    @Column(name = "ATTACHMENT_GRP")
    private long attachmentGrp;
    @Column(name = "PO_NUMBER", length = 20)
    private String poNumber;
    @Column(name = "PO_LINE")
    private long poLine;

    public GTransactLog(Object[] element) {
       this.transactId = ((Number)element[0]).longValue();
       this.transactDate = (Date)element[1];
        this.loginId = (String)element[2];
        this.businessUnit = (String)element[3];
        this.request = (Clob)element[4];
        this.response = (Clob)element[5];
        this.operation = (String)element[6];
        this.userType = (String)element[7];
        this.sourceKey = (String)element[8];
        this.vNumber = (String)element[9];
        this.siteCode = (String)element[10];
        this.moduleType = (String)element[11];
        this.sequenceNumber = ((Number)element[12]).longValue();
        this.revision = (String)element[13];
        this.eventType = (String)element[14];
        this.form = (String)element[15];
        this.filename = (String)element[16];
        this.yearMonth = (String)element[17];
        this.atSn = ((Number)element[18]).longValue();
        this.exportLicense = (String)element[19];
        this.exportDateValid = (Date)element[20];
        this.exportClassificationUs = (String)element[21];
        this.exportClassificationUk = (String)element[22];
        this.connectionIp = (String)element[23];
        this.attachmentGrp = ((Number)element[24]).longValue();
        this.proprietary = (String)element[25];
        this.poNumber = (String)element[26];
        this.poLine = ((Number)element[27]).longValue();
    }

    public GTransactLog() {
    }
    
    public long getTransactId() {
        return transactId;
    }

    public void setTransactId(long transactId) {
        this.transactId = transactId;
    }

    public Date getTransactDate() {
        return transactDate;
    }

    public void setTransactDate(Date transactDate) {
        this.transactDate = transactDate;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Clob getRequest() {
        return request;
    }

    public void setRequest(Clob request) {
        this.request = request;
    }

    public Clob getResponse() {
        return response;
    }

    public void setResponse(Clob response) {
        this.response = response;
    }

    public String getOperation() {
        return operation;
    }

    public void setOperation(String operation) {
        this.operation = operation;
    }

    public String getUserType() {
        return userType;
    }

    public void setUserType(String userType) {
        this.userType = userType;
    }

    public String getSourceKey() {
        return sourceKey;
    }

    public void setSourceKey(String sourceKey) {
        this.sourceKey = sourceKey;
    }

    public String getvNumber() {
        return vNumber;
    }

    public void setvNumber(String vNumber) {
        this.vNumber = vNumber;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public long getSequenceNumber() {
        return sequenceNumber;
    }

    public void setSequenceNumber(long sequenceNumber) {
        this.sequenceNumber = sequenceNumber;
    }

    public String getRevision() {
        return revision;
    }

    public void setRevision(String revision) {
        this.revision = revision;
    }

    public String getEventType() {
        return eventType;
    }

    public void setEventType(String eventType) {
        this.eventType = eventType;
    }

    public String getForm() {
        return form;
    }

    public void setForm(String form) {
        this.form = form;
    }

    public String getFilename() {
        return filename;
    }

    public void setFilename(String filename) {
        this.filename = filename;
    }

    public String getYearMonth() {
        return yearMonth;
    }

    public void setYearMonth(String yearMonth) {
        this.yearMonth = yearMonth;
    }

    public String getExportLicense() {
        return exportLicense;
    }

    public void setExportLicense(String exportLicense) {
        this.exportLicense = exportLicense;
    }

    public Date getExportDateValid() {
        return exportDateValid;
    }

    public void setExportDateValid(Date exportDateValid) {
        this.exportDateValid = exportDateValid;
    }

    public String getExportClassificationUs() {
        return exportClassificationUs;
    }

    public void setExportClassificationUs(String exportClassificationUs) {
        this.exportClassificationUs = exportClassificationUs;
    }

    public String getExportClassificationUk() {
        return exportClassificationUk;
    }

    public void setExportClassificationUk(String exportClassificationUk) {
        this.exportClassificationUk = exportClassificationUk;
    }

    public String getConnectionIp() {
        return connectionIp;
    }

    public void setConnectionIp(String connectionIp) {
        this.connectionIp = connectionIp;
    }

    public long getAtSn() {
        return atSn;
    }

    public void setAtSn(long atSn) {
        this.atSn = atSn;
    }

    public String getProprietary() {
        return proprietary;
    }

    public void setProprietary(String proprietary) {
        this.proprietary = proprietary;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public long getPoLine() {
        return poLine;
    }

    public void setPoLine(long poLine) {
        this.poLine = poLine;
    }
   
}