// LINT_TAG F32DACF8A7CE352AA5381172579F7A3A38C5E6F15CEF3E5F66869349B33856A4
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.CmRecord;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.StringHelper;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import static java.util.Objects.isNull;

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
    private String cmProjectDesc;

    public CmListResultDTO() {
    }

    public CmListResultDTO(Object [] item, List<SelectDTO> selects, boolean showDetail, DateUtils dateUtils) {
        int index = 0;
        this.setCmsn(((BigDecimal) item[index++]).longValue());
        this.setCmnumber((String) item[index++]);
        this.setCmStatus((String) item[index++]);
        this.setCmSummary((String) item[index++]);
        this.setCmDateCreat((Date) item[index++]);
        this.setCmInspector((String) item[index++]);
        this.setAuthorName(StringHelper.getConcatenatedString((String) item[index++], (String) item[index++]));
        this.setCmWhoResp((String) item[index++]);
        this.setAssignedToName(StringHelper.getConcatenatedString((String) item[index++], (String) item[index++]));
        this.setCmPn((String) item[index++]);
        this.setPartDescription((String) item[index++]);
        this.setCmPnRev((String) item[index++]);
        this.setCmModelNumber((String) item[index++]);
        this.setCustomerNumber((String) item[index++]);
        this.setCustomerName((String) item[index++]);
        this.setSalesOrderNumber((String) item[index++]);
        this.setSalesOrderLineNumber((String) item[index++]);
        this.setCmSupplier((String) item[index++]);
        this.setSupplierName((String) item[index++]);
        this.setSiteCode((String) item[index++]);
        this.setCmSupPn((String) item[index++]);
        this.setCmPo((String) item[index++]);
        this.setCmLn((item[index] != null) ? ((BigDecimal) item[index]).longValue() : null);
        index++;
        this.setReleaseNum((item[index] != null) ? ((BigDecimal) item[index]).longValue() : null);
        index++;
        this.setCmDrawNum((String) item[index++]);
        this.setCmDrawRev((String) item[index++]);
        this.setCmContract((String) item[index++]);
        this.setCmProject((String) item[index++]);
        this.setCmPriority((String) item[index++]);
        this.setCmProgramcode((String) item[index++]);
        this.setCmPartCriticality((String) item[index++]);
        this.setProductGroup((String) item[index++]);
        this.setProductSubgroup((String) item[index++]);
        this.setMfgPartNumber((String) item[index++]);
        this.setPlanner((String) item[index++]);
        this.setCmBuyer((String) item[index++]);
        this.setNextEscDate((Date) item[index++]);
        this.setLastEscLoginid((String) item[index++]);
        this.setCmRev((String) item[index++]);
        this.setCmType((String) item[index++]);
        this.setTypeRev((item[index] != null) ? ((BigDecimal) item[index]).longValue() : null);
        index++;
        this.setRevision(((BigDecimal) item[index++]).longValue());
        this.setWhoModified((String) item[index++]);
        this.setDateModified((Date) item[index++]);
        this.setBusinessUnit((String) item[index++]);
        this.setDueDate((Date) item[index++]);
        this.setOwner((String) item[index++]);
        this.setCmExtension((Date) item[index++]);
        this.setAlternate((String) item[index++]);
        this.setCmCommodity((String) item[index++]);
        this.setCmDocumentCompleted((String) item[index++]);
        this.setCmMslLevel((String) item[index++]);
        this.setRefDocModuleCode((String) item[index++]);
        this.setRefDocSequence((item[index] != null) ? ((BigDecimal) item[index]).longValue() : null);
        index++;
        this.setCategory((String) item[index++]);
        this.setCaNum((String) item[index++]);
        this.setChNum((String) item[index++]);
        this.setDmNum((item[index] != null) ? ((BigDecimal) item[index]).longValue() : null);
        index++;
        this.setNcNum((String) item[index++]);
        this.setChangeClassification((String) item[index++]);
        this.setChangeDisposition((String) item[index++]);
        this.setChangePriority((String) item[index++]);
        this.setCmProjectDesc((String) item[index++]);

        if (showDetail) {
            this.setDateCompleted((Date) item[index++]);
            this.setDateExtended((Date) item[index++]);
            this.setTaskPlanNextEscDate((Date) item[index++]);
            this.setTaskPlanLastEscLoginid((String) item[index++]);
            if (!isNull(item[index])) {
                this.setTaskSequence(((BigDecimal) item[index]).longValue());
            }
            index++;

        }

        if (!selects.isEmpty()) {
            this.additionalFields = new ArrayList<>();
            for ( SelectDTO s : selects ) {
                CustomDataDTO data = new CustomDataDTO();
                data.setName(s.getSelectAs());
                data.setDisplayName(s.getDisplayKey());
                data.setCustomValue(dateUtils.convertDateTimeOfCustomDataSegmentToBuTime(data.getName(), item[index++], this.getBusinessUnit()));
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

    public String getCmProjectDesc() {
        return cmProjectDesc;
    }

    public void setCmProjectDesc(String cmProjectDesc) {
        this.cmProjectDesc = cmProjectDesc;
    }

    public void setTaskPlanScheduleStatus(String taskPlanScheduleStatus) {
        this.taskPlanScheduleStatus = taskPlanScheduleStatus;
    }
}
