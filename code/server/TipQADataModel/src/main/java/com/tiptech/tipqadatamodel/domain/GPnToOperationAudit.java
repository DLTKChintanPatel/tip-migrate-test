package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class GPnToOperationAudit extends DomainBase {
    private long GPnToOperationAuditPk;
    private long GPnToOperationPk;
    private long revision;
    private String partNumber;
    private String operationCode;
    private Long opportunityCount;
    private String loginid;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    private Long groupSize;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date lastCalcDate;
    private String emailTo;
    private Long cpv;
    private Long calcFrequency;
    private String processCode;
    private String processDefault;
    private String applyToDpm;
    private String businessUnit;

    public long getGPnToOperationAuditPk() {
        return GPnToOperationAuditPk;
    }

    public void setGPnToOperationAuditPk(long GPnToOperationAuditPk) {
        this.GPnToOperationAuditPk = GPnToOperationAuditPk;
    }

    public long getGPnToOperationPk() {
        return GPnToOperationPk;
    }

    public void setGPnToOperationPk(long GPnToOperationPk) {
        this.GPnToOperationPk = GPnToOperationPk;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public Long getOpportunityCount() {
        return opportunityCount;
    }

    public void setOpportunityCount(Long opportunityCount) {
        this.opportunityCount = opportunityCount;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public Long getGroupSize() {
        return groupSize;
    }

    public void setGroupSize(Long groupSize) {
        this.groupSize = groupSize;
    }

    public Date getLastCalcDate() {
        return lastCalcDate;
    }

    public void setLastCalcDate(Date lastCalcDate) {
        this.lastCalcDate = lastCalcDate;
    }

    public String getEmailTo() {
        return emailTo;
    }

    public void setEmailTo(String emailTo) {
        this.emailTo = emailTo;
    }

    public Long getCpv() {
        return cpv;
    }

    public void setCpv(Long cpv) {
        this.cpv = cpv;
    }

    public Long getCalcFrequency() {
        return calcFrequency;
    }

    public void setCalcFrequency(Long calcFrequency) {
        this.calcFrequency = calcFrequency;
    }

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }

    public String getProcessDefault() {
        return processDefault;
    }

    public void setProcessDefault(String processDefault) {
        this.processDefault = processDefault;
    }

    public String getApplyToDpm() {
        return applyToDpm;
    }

    public void setApplyToDpm(String applyToDpm) {
        this.applyToDpm = applyToDpm;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
