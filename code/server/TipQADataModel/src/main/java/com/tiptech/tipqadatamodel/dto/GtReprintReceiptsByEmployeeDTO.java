// LINT_TAG B6094DB0C71C548CF8928C6C054BA3B437532B62843ECE0E9545653EE19333CE
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.util.Date;
import java.util.List;

public class GtReprintReceiptsByEmployeeDTO {
    private String toolNum;
    private String outEmployee;
    private String businessUnit;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date outDate;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dueDate;
    private Long toolUseOutMtsn;
    private String parentToolNum;
    private String workOrder;
    private String outLocation;
    private String project;
    private String deptNum;
    private String issuedToLocation;
    private long toolUseGroup;
    private String firstname;
    private String lastname;
    private String workShift;
    private String toolNumDesc;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date calDueDate;
    private String partNumber;
    private String partRevision;
    private String useAsTstStation;
    private String transOutDisplayMessage;
    @JsonIgnore
    private List<MemoTextForReportDTO> commentContent;

    public GtReprintReceiptsByEmployeeDTO() {}
    
    public GtReprintReceiptsByEmployeeDTO(Object item[]) {
        this.toolNum = (String)item[0];
        this.outEmployee = (String)item[1];
        this.businessUnit = (String)item[2];
        this.outDate = (Date)item[3];
        this.dueDate = (Date)item[4];
        this.toolUseOutMtsn = (item[5] != null) ? ((Number)item[5]).longValue() : null;
        this.parentToolNum = (String)item[6];
        this.workOrder = (String)item[7];
        this.outLocation = (String)item[8];
        this.project = (String)item[9];
        this.deptNum = (String)item[10];
        this.issuedToLocation = (String)item[11];
        this.toolUseGroup = ((Number)item[12]).longValue();
        this.firstname = (String)item[13];
        this.lastname = (String)item[14];
        this.workShift = (String)item[15];
        this.toolNumDesc = (String)item[16];
        this.calDueDate = (Date)item[17];
        this.partNumber = (String)item[18];
        this.partRevision = (String)item[19];
        this.useAsTstStation = (String)item[20];
        this.transOutDisplayMessage = (String)item[21];
    }
    
    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getOutEmployee() {
        return outEmployee;
    }

    public void setOutEmployee(String outEmployee) {
        this.outEmployee = outEmployee;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Date getOutDate() {
        return outDate;
    }

    public void setOutDate(Date outDate) {
        this.outDate = outDate;
    }

    public Date getDueDate() {
        return dueDate;
    }

    public void setDueDate(Date dueDate) {
        this.dueDate = dueDate;
    }

    public Long getToolUseOutMtsn() {
        return toolUseOutMtsn;
    }

    public void setToolUseOutMtsn(Long toolUseOutMtsn) {
        this.toolUseOutMtsn = toolUseOutMtsn;
    }

    public String getParentToolNum() {
        return parentToolNum;
    }

    public void setParentToolNum(String parentToolNum) {
        this.parentToolNum = parentToolNum;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getOutLocation() {
        return outLocation;
    }

    public void setOutLocation(String outLocation) {
        this.outLocation = outLocation;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getDeptNum() {
        return deptNum;
    }

    public void setDeptNum(String deptNum) {
        this.deptNum = deptNum;
    }

    public String getIssuedToLocation() {
        return issuedToLocation;
    }

    public void setIssuedToLocation(String issuedToLocation) {
        this.issuedToLocation = issuedToLocation;
    }

    public long getToolUseGroup() {
        return toolUseGroup;
    }

    public void setToolUseGroup(long toolUseGroup) {
        this.toolUseGroup = toolUseGroup;
    }

    public String getFirstname() {
        return firstname;
    }

    public void setFirstname(String firstname) {
        this.firstname = firstname;
    }

    public String getLastname() {
        return lastname;
    }

    public void setLastname(String lastname) {
        this.lastname = lastname;
    }

    public String getWorkShift() {
        return workShift;
    }

    public void setWorkShift(String workShift) {
        this.workShift = workShift;
    }

    public String getToolNumDesc() {
        return toolNumDesc;
    }

    public void setToolNumDesc(String toolNumDesc) {
        this.toolNumDesc = toolNumDesc;
    }

    public Date getCalDueDate() {
        return calDueDate;
    }

    public void setCalDueDate(Date calDueDate) {
        this.calDueDate = calDueDate;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getUseAsTstStation() {
        return useAsTstStation;
    }

    public void setUseAsTstStation(String useAsTstStation) {
        this.useAsTstStation = useAsTstStation;
    }

    public String getTransOutDisplayMessage() {
        return transOutDisplayMessage;
    }

    public void setTransOutDisplayMessage(String transOutDisplayMessage) {
        this.transOutDisplayMessage = transOutDisplayMessage;
    }

    public List<MemoTextForReportDTO> getCommentContent() {
        return commentContent;
    }

    public void setCommentContent(List<MemoTextForReportDTO> commentContent) {
        this.commentContent = commentContent;
    }
}
