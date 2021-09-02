// LINT_TAG DD4ABB439706CB146391F9CF1B663F23B6CED85BDC568901923FB8564123FA46
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.CmRecord;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

public class CmListResultDTO extends CmRecord {

    private String assignedToName;
    private String authorName;
    private String partDescription;
    private String customerName;
    private String supplierName;
    private Boolean isCmViewOnly;
    private List<CustomDataDTO> additionalFields;

    // Cm Task Plan Fields
    private String taskCode;
    private String taskDesc;
    private String isHeader;
    private BigDecimal percentComplete;
    private Long taskSequence;
    private String taskPlanRiskAssessmentLevel;
    private String assignTo;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date dateActionDue;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date dateExtended;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date scheduledStartDate;
    private long daysRequired;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date dateCompleted;
    private String completedBy;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date taskPlanNextEscDate;
    private String taskPlanLastEscLoginid;
    private String extendedBy;
    private long taskPlanRevision;
    private String taskPlanWhoModified;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date taskPlanDateModified;
    private String isTaskPlanTextRevised;
    private String taskPlanScheduleStatus;

    public CmListResultDTO() {
    }

    public String getAssignedToName() {
        return assignedToName;
    }

    public void setAssignedToName(String assignedToName) {
        this.assignedToName = assignedToName;
    }

    public String getAuthorName() {
        return authorName;
    }

    public void setAuthorName(String authorName) {
        this.authorName = authorName;
    }

    public String getPartDescription() {
        return partDescription;
    }

    public void setPartDescription(String partDescription) {
        this.partDescription = partDescription;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public String getSupplierName() {
        return supplierName;
    }

    public void setSupplierName(String supplierName) {
        this.supplierName = supplierName;
    }

    public Boolean getCmViewOnly() {
        return isCmViewOnly;
    }

    public void setCmViewOnly(Boolean cmViewOnly) {
        isCmViewOnly = cmViewOnly;
    }

    public List<CustomDataDTO> getAdditionalFields() {
        return additionalFields;
    }

    public void setAdditionalFields(List<CustomDataDTO> additionalFields) {
        this.additionalFields = additionalFields;
    }

    public String getTaskCode() {
        return taskCode;
    }

    public void setTaskCode(String taskCode) {
        this.taskCode = taskCode;
    }

    public String getTaskDesc() {
        return taskDesc;
    }

    public void setTaskDesc(String taskDesc) {
        this.taskDesc = taskDesc;
    }

    public String getIsHeader() {
        return isHeader;
    }

    public void setIsHeader(String isHeader) {
        this.isHeader = isHeader;
    }

    public BigDecimal getPercentComplete() {
        return percentComplete;
    }

    public void setPercentComplete(BigDecimal percentComplete) {
        this.percentComplete = percentComplete;
    }

    public Long getTaskSequence() {
        return taskSequence;
    }

    public void setTaskSequence(Long taskSequence) {
        this.taskSequence = taskSequence;
    }

    public String getTaskPlanRiskAssessmentLevel() {
        return taskPlanRiskAssessmentLevel;
    }

    public void setTaskPlanRiskAssessmentLevel(String taskPlanRiskAssessmentLevel) {
        this.taskPlanRiskAssessmentLevel = taskPlanRiskAssessmentLevel;
    }

    public String getAssignTo() {
        return assignTo;
    }

    public void setAssignTo(String assignTo) {
        this.assignTo = assignTo;
    }

    public Date getDateActionDue() {
        return dateActionDue;
    }

    public void setDateActionDue(Date dateActionDue) {
        this.dateActionDue = dateActionDue;
    }

    public Date getDateExtended() {
        return dateExtended;
    }

    public void setDateExtended(Date dateExtended) {
        this.dateExtended = dateExtended;
    }

    public Date getScheduledStartDate() {
        return scheduledStartDate;
    }

    public void setScheduledStartDate(Date scheduledStartDate) {
        this.scheduledStartDate = scheduledStartDate;
    }

    public long getDaysRequired() {
        return daysRequired;
    }

    public void setDaysRequired(long daysRequired) {
        this.daysRequired = daysRequired;
    }

    public Date getDateCompleted() {
        return dateCompleted;
    }

    public void setDateCompleted(Date dateCompleted) {
        this.dateCompleted = dateCompleted;
    }

    public String getCompletedBy() {
        return completedBy;
    }

    public void setCompletedBy(String completedBy) {
        this.completedBy = completedBy;
    }

    public Date getTaskPlanNextEscDate() {
        return taskPlanNextEscDate;
    }

    public void setTaskPlanNextEscDate(Date taskPlanNextEscDate) {
        this.taskPlanNextEscDate = taskPlanNextEscDate;
    }

    public String getTaskPlanLastEscLoginid() {
        return taskPlanLastEscLoginid;
    }

    public void setTaskPlanLastEscLoginid(String taskPlanLastEscLoginid) {
        this.taskPlanLastEscLoginid = taskPlanLastEscLoginid;
    }

    public String getExtendedBy() {
        return extendedBy;
    }

    public void setExtendedBy(String extendedBy) {
        this.extendedBy = extendedBy;
    }

    public long getTaskPlanRevision() {
        return taskPlanRevision;
    }

    public void setTaskPlanRevision(long taskPlanRevision) {
        this.taskPlanRevision = taskPlanRevision;
    }

    public String getTaskPlanWhoModified() {
        return taskPlanWhoModified;
    }

    public void setTaskPlanWhoModified(String taskPlanWhoModified) {
        this.taskPlanWhoModified = taskPlanWhoModified;
    }

    public Date getTaskPlanDateModified() {
        return taskPlanDateModified;
    }

    public void setTaskPlanDateModified(Date taskPlanDateModified) {
        this.taskPlanDateModified = taskPlanDateModified;
    }

    public String getIsTaskPlanTextRevised() {
        return isTaskPlanTextRevised;
    }

    public void setIsTaskPlanTextRevised(String isTaskPlanTextRevised) {
        this.isTaskPlanTextRevised = isTaskPlanTextRevised;
    }

    public String getTaskPlanScheduleStatus() {
        return taskPlanScheduleStatus;
    }

    public void setTaskPlanScheduleStatus(String taskPlanScheduleStatus) {
        this.taskPlanScheduleStatus = taskPlanScheduleStatus;
    }
}
