// LINT_TAG 8CA0B2DDF481860A56EDBF5D11247D8D95BC9FFBED006B005B2D3264DD5D3F08
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.RskRecord;
import com.tiptech.tipqadatamodel.domain.RskRecord;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.StringHelper;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

public class RskListResultDTO extends RskRecord {

    private String assignedToName;
    private String authorName;
    private String partDescription;
    private String customerName;
    private String supplierName;
    private Boolean isRskViewOnly;
    private List<CustomDataDTO> additionalFields;

    //Rsk Task Plan Fields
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

    public RskListResultDTO() {
    }

    public RskListResultDTO(Object [] item, List<SelectDTO> selects, boolean showTaskPlanningDetail) {
        int index = 0;
        this.setRsksn(((BigDecimal) item[index++]).longValue());
        this.setRsknumber((String) item[index++]);
        this.setRskStatus((String) item[index++]);
        this.setRskSummary((String) item[index++]);
        this.setRskDateCreat((Date) item[index++]);
        this.setRskInspector((String) item[index++]);
        this.setAuthorName(StringHelper.getConcatenatedString((String) item[index++], (String) item[index++]));
        this.setRskWhoResp((String) item[index++]);
        this.setAssignedToName(StringHelper.getConcatenatedString((String) item[index++], (String) item[index++]));
        this.setRskPn((String) item[index++]);
        this.setPartDescription((String) item[index++]);
        this.setRskPnRev((String) item[index++]);
        this.setRskModelNumber((String) item[index++]);
        this.setCustomerNumber((String) item[index++]);
        this.setCustomerName((String) item[index++]);
        this.setSalesOrderNumber((String) item[index++]);
        this.setSalesOrderLineNumber((String) item[index++]);
        this.setRskSupplier((String) item[index++]);
        this.setSupplierName((String) item[index++]);
        this.setSiteCode((String) item[index++]);
        this.setRskSupPn((String) item[index++]);
        this.setRskPo((String) item[index++]);
        this.setRskLn((item[index] != null) ? ((BigDecimal) item[index]).longValue() : null);
        index++;
        this.setReleaseNum((item[index] != null) ? ((BigDecimal) item[index]).longValue() : null);
        index++;
        this.setRskDrawNum((String) item[index++]);
        this.setRskDrawRev((String) item[index++]);
        this.setRskContract((String) item[index++]);
        this.setRskProject((String) item[index++]);
        this.setRskPriority((String) item[index++]);
        this.setRskProgramcode((String) item[index++]);
        this.setRskPartCriticality((String) item[index++]);
        this.setProductGroup((String) item[index++]);
        this.setProductSubgroup((String) item[index++]);
        this.setMfgPartNumber((String) item[index++]);
        this.setPlanner((String) item[index++]);
        this.setRskBuyer((String) item[index++]);
        this.setNextEscDate((Date) item[index++]);
        this.setLastEscLoginid((String) item[index++]);
        this.setRskRev((String) item[index++]);
        this.setRskType((String) item[index++]);
        this.setTypeRev((item[index] != null) ? ((BigDecimal) item[index]).longValue() : null);
        index++;
        this.setRevision(((BigDecimal) item[index++]).longValue());
        this.setWhoModified((String) item[index++]);
        this.setDateModified((Date) item[index++]);
        this.setBusinessUnit((String) item[index++]);
        this.setDueDate((Date) item[index++]);
        this.setOwner((String) item[index++]);
        this.setScheduleStatus((String) item[index++]);
        this.setRskExtension((Date) item[index++]);
        this.setRiskAssessmentLevel((String) item[index++]);
        this.setRiskCompletedBy((String) item[index++]);
        this.setDateRiskCompleted((Date) item[index++]);
        this.setRskDocumentCompleted((String) item[index++]);

        if (showTaskPlanningDetail) {
            this.setTaskCode((String) item[index++]);
            this.setTaskDesc((String) item[index++]);
            this.setIsTaskPlanTextRevised((String) item[index++]);
            this.setDateCompleted((Date) item[index++]);
            this.setCompletedBy((String) item[index++]);
            this.setTaskPlanRevision((item[index] != null) ? ((BigDecimal) item[index]).longValue() : 0);
            index++;
            this.setTaskPlanWhoModified((String) item[index++]);
            this.setTaskPlanDateModified((Date) item[index++]);
            this.setAssignTo((String) item[index++]);
            this.setDateActionDue((Date) item[index++]);
            this.setDateExtended((Date) item[index++]);
            this.setExtendedBy((String) item[index++]);
            this.setTaskPlanNextEscDate((Date) item[index++]);
            this.setTaskPlanLastEscLoginid((String) item[index++]);
            this.setTaskSequence((item[index] != null) ? ((BigDecimal) item[index]).longValue() : null);
            index++;
            this.setIsHeader((String) item[index++]);
            this.setPercentComplete((BigDecimal) item[index++]);
            this.setScheduledStartDate((Date) item[index++]);
            this.setTaskPlanRiskAssessmentLevel((String) item[index++]);
            this.setDaysRequired((item[index] != null) ? ((BigDecimal) item[index]).longValue() : 0);
            index++;
            this.setTaskPlanScheduleStatus((String) item[index++]);
        }

        if ( selects.size() > 0 ) {
            this.additionalFields = new ArrayList<>();
            for ( SelectDTO s : selects ) {
                CustomDataDTO data = new CustomDataDTO();
                data.setName(s.getSelectAs());
                data.setDisplayName(s.getDisplayKey());
                data.setCustomValue(item[index++]);
                additionalFields.add(data);
            }
        }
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

    public Boolean getRskViewOnly() {
        return isRskViewOnly;
    }

    public void setRskViewOnly(Boolean rskViewOnly) {
        isRskViewOnly = rskViewOnly;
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
