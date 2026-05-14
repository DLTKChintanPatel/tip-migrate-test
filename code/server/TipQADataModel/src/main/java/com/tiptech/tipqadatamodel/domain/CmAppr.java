// LINT_TAG 998D8D49AAF94AA57456CC18C485BB30B04B1FCE79B5A352884D8F42C513CA7F
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "CM_APPR")
public class CmAppr extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "CM_APPR_PK")
    private long cmApprPk;
    @Column(name = "CMSN", nullable = false)
    private long cmsn;
    @Column(name = "PRESP", nullable = false, length = 8)
    private String presp;
    @Column(name = "REVISION", nullable = false, length = 2)
    private String revision;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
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

    public long getCmApprPk() {
        return cmApprPk;
    }

    public void setCmApprPk(long cmApprPk) {
        this.cmApprPk = cmApprPk;
    }

    public long getCmsn() {
        return cmsn;
    }

    public void setCmsn(long cmsn) {
        this.cmsn = cmsn;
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