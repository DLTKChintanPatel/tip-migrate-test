// LINT_TAG 8EA3A02AC76A8C53680CC372C66E2063F7C542F1B53EEEFDE4831665BF3594C
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class FmeAppr extends DomainBase {
    private long fmeApprPk;
    private long fmesn;
    private String presp;
    private String revision;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date datetimeAppr;
    private String approvedby;
    private String approvalStatus;
    private Long asmntOrder;
    private String businessUnit;
    private String linkedApprGroup;

    public long getFmeApprPk() {
        return fmeApprPk;
    }

    public void setFmeApprPk(long fmeApprPk) {
        this.fmeApprPk = fmeApprPk;
    }

    public long getFmesn() {
        return fmesn;
    }

    public void setFmesn(long fmesn) {
        this.fmesn = fmesn;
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