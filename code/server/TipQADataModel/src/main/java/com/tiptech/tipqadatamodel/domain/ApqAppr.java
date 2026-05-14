// LINT_TAG 77541F411E20A309E692B9750DEA2C2FC19E5EB7E68AB4F6BC2CAF416A42508C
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

@Entity
@Table(name = "APQ_APPR")
public class ApqAppr extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)

    @Column(name = "APQ_APPR_PK")
    private long apqApprPk;
    @Column(name = "APQSN", nullable = false)
    private long apqsn;
    @Column(name = "PRESP", nullable = false, length = 8)
    private String presp;
    @Column(name = "REVISION", nullable = false, length = 2)
    private String revision;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATETIME_APPR", length = 7)
    private Date datetimeAppr;
    @Column(name = "APPROVEDBY", length = 8)
    private String approvedby;
    @Column(name = "APPROVAL_STATUS", length = 3)
    private String approvalStatus;
    @Column(name = "ASMNT_ORDER")
    private Long asmntOrder;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "LINKED_APPR_GROUP", length = 8)
    private String linkedApprGroup;

    public long getApqApprPk() {
        return apqApprPk;
    }

    public void setApqApprPk(long apqApprPk) {
        this.apqApprPk = apqApprPk;
    }

    public long getApqsn() {
        return apqsn;
    }

    public void setApqsn(long apqsn) {
        this.apqsn = apqsn;
    }

    public String getPresp() {
        return presp;
    }

    public void setPresp(String presp) {
        this.presp = presp;
    }

    public String getRevision() {
        return revision;
    }

    public void setRevision(String revision) {
        this.revision = revision;
    }

    public Date getDatetimeAppr() {
        return datetimeAppr;
    }

    public void setDatetimeAppr(Date datetimeAppr) {
        this.datetimeAppr = datetimeAppr;
    }

    public String getApprovedby() {
        return approvedby;
    }

    public void setApprovedby(String approvedby) {
        this.approvedby = approvedby;
    }

    public String getApprovalStatus() {
        return approvalStatus;
    }

    public void setApprovalStatus(String approvalStatus) {
        this.approvalStatus = approvalStatus;
    }

    public Long getAsmntOrder() {
        return asmntOrder;
    }

    public void setAsmntOrder(Long asmntOrder) {
        this.asmntOrder = asmntOrder;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getLinkedApprGroup() {
        return linkedApprGroup;
    }

    public void setLinkedApprGroup(String linkedApprGroup) {
        this.linkedApprGroup = linkedApprGroup;
    }
}