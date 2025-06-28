// LINT_TAG 32DA017903A6FABE086422EC43A94B7477FEE3D4A2EC156AD2DF49C2FD8491F7
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.GDepartmentToAprovals;
import com.tiptech.tipqadatamodel.domain.GDepartmentToAprovalsExt;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;
import org.springframework.beans.BeanUtils;

import java.util.Date;

public class GDepartmentToAprovalRelationsDetailsDTO {

    private long gdepartmentToAprovalsPk;
    private String deptNumber;
    private String approvalGroup;
    private Long asmntOrder;
    private String approvals;
    private String notification;
    private String businessUnit;

    private String revisedBy;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateRevised;
    private String origBusinessUnit;

    public GDepartmentToAprovalRelationsDetailsDTO() {
    }

    public GDepartmentToAprovalRelationsDetailsDTO(GDepartmentToAprovals gDepartmentToAprovals, GDepartmentToAprovalsExt gDepartmentToAprovalsExt) {
        BeanUtils.copyProperties(gDepartmentToAprovals, this);
        BeanUtils.copyProperties(gDepartmentToAprovalsExt, this);
    }

    public long getGdepartmentToAprovalsPk() {
        return gdepartmentToAprovalsPk;
    }

    public void setGdepartmentToAprovalsPk(long gdepartmentToAprovalsPk) {
        this.gdepartmentToAprovalsPk = gdepartmentToAprovalsPk;
    }

    public String getDeptNumber() {
        return this.deptNumber;
    }

    public void setDeptNumber(String deptNumber) {
        this.deptNumber = deptNumber;
    }

    public String getApprovalGroup() {
        return this.approvalGroup;
    }

    public void setApprovalGroup(String approvalGroup) {
        this.approvalGroup = approvalGroup;
    }

    public Long getAsmntOrder() {
        return this.asmntOrder;
    }

    public void setAsmntOrder(Long asmntOrder) {
        this.asmntOrder = asmntOrder;
    }

    public String getApprovals() {
        return this.approvals;
    }

    public void setApprovals(String approvals) {
        this.approvals = approvals;
    }

    public String getNotification() {
        return this.notification;
    }

    public void setNotification(String notification) {
        this.notification = notification;
    }

    public String getBusinessUnit() {
        return this.businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }
}
