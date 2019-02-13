// LINT_TAG F32B23F6806F4D4428AB44B6AA473DEEE392E4115F336D4BF4DA9B502B9A0F03
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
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
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date dateRevised;
//    private String origBusinessUnit;

    public GDepartmentToAprovalRelationsDetailsDTO() {
    }

    public GDepartmentToAprovalRelationsDetailsDTO(Object[] element) {
        this.gdepartmentToAprovalsPk = element[0] == null ? null : ((Number) element[0]).longValue();
        this.deptNumber = (String) element[1];
        this.approvalGroup = (String) element[2];
        this.asmntOrder = element[3] == null ? null : ((Number) element[3]).longValue();
        this.approvals = (String) element[4];
        this.notification = (String) element[5];
        this.businessUnit = (String) element[6];
        this.revisedBy = (String) element[7];
        this.dateRevised = (Date) element[8];
//        this.origBusinessUnit = (Date) element[9];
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
}
