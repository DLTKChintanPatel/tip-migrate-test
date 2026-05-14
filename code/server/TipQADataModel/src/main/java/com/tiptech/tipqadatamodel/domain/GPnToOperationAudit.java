package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "G_PN_TO_OPERATION_AUDIT")
public class GPnToOperationAudit extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_PN_TO_OPERATION_AUDIT_PK")
    private long GPnToOperationAuditPk;
    @Column(name = "G_PN_TO_OPERATION_PK", nullable = false)
    private long GPnToOperationPk;
    @Column(name = "REVISION")
    private long revision;
    @Column(name = "PART_NUMBER", nullable = false, length = 50)
    private String partNumber;
    @Column(name = "OPERATION_CODE", nullable = false, length = 15)
    private String operationCode;
    @Column(name = "OPPORTUNITY_COUNT")
    private Long opportunityCount;
    @Column(name = "LOGINID", length = 8)
    private String loginid;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 7)
    private Date dateModified;
    @Column(name = "GROUP_SIZE")
    private Long groupSize;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "LAST_CALC_DATE", length = 7)
    private Date lastCalcDate;
    @Column(name = "EMAIL_TO", length = 8)
    private String emailTo;
    @Column(name = "CPV")
    private Long cpv;
    @Column(name = "CALC_FREQUENCY")
    private Long calcFrequency;
    @Column(name = "PROCESS_CODE", nullable = false, length = 20)
    private String processCode;
    @Column(name = "PROCESS_DEFAULT", nullable = false, length = 1)
    private String processDefault;
    @Column(name = "APPLY_TO_DPM", nullable = false, length = 1)
    private String applyToDpm;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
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