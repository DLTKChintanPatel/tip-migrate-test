// LINT_TAG E3960F807E292C8ACB9AB20AAB64FAD5B3FC751191387E1EF5ADDFCE3B112F3C
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.RskRecord;
import com.tiptech.tipqadatamodel.util.DateUtils;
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
    private String supplierName;
    private Boolean isRskViewOnly;
    private List<CustomDataDTO> additionalFields;
    private String rskProjectDesc;

    //@JsonSerialize(using= JsonDateSerializer.class)
    //@JsonDeserialize(using= JsonDateDeserializer.class)

    //Rsk Task Plan Fields
    private long rskTaskPlanPk;
    private long tpsn;
    private String risk;
    private String ptAreasOfImp;
    private String severity;
    private String likelihood;
    private String riskImpact;
    private Long riskRatio;
    private String caRequired;
    private String canumber;
    private String caStatus;
    private String action;
    private String reEvalSeverity;
    private String reEvalLikelihood;
    private String reEvalRiskImpact;
    private Long reEvalRiskRatio;
    private String taskOwner;
    private String taskComplete;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date dateCompleted;
    private String completedBy;
    private long taskRevision;
    private String taskWhoModified;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date taskDateModified;
    private String taskAssignTo;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date dateActionDue;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date taskDateExtended;
    private String taskExtendedBy;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date taskNextEscDate;
    private String taskLastEscLoginid;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date taskLastEscDate;
    private Long taskSequence;
    private Long taskEscsn;

    //Type
    private Long riskPriorityMedThres;
    private Long riskPriorityHighThres;
    private Long riskPriorityExtrThres;
    private String riskPriorityLowColor;
    private String riskPriorityMedColor;
    private String riskPriorityHighColor;
    private String riskPriorityExtrColor;
    
    // Task Planning Detail fields
    private String taskCode;
    private String taskDesc;
    private String isHeader;
    private Long percentComplete;
    private String taskPlanRiskAssessmentLevel;
    private String assignTo;
    private Date scheduledStartDate;
    private Long daysRequired;
    private String extendedBy;
    private Long taskPlanRevision;
    private Date taskPlanDateModified;
    private String taskPlanWhoModified;
    private String isTaskPlanTextRevised;
    private String taskPlanScheduleStatus;
    private Date taskPlanNextEscDate;
    private String taskPlanLastEscLoginid;


    public RskListResultDTO() {
    }

    public RskListResultDTO(Object [] item, List<SelectDTO> selects, boolean showTaskPlanningDetail, DateUtils dateUtils) {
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
        this.setRskExtension((Date) item[index++]);
        this.setRiskAssessmentLevel((String) item[index++]);
        this.setProcessDateCls((Date) item[index++]);
        this.setRskDocumentCompleted((String) item[index++]);
        if (showTaskPlanningDetail) {
            this.setRskTaskPlanPk((item[index] != null) ? ((BigDecimal) item[index]).longValue() : 0);
            index++;
            this.setTpsn((item[index] != null) ? ((BigDecimal) item[index]).longValue() : 0);
            index++;
            this.setRisk((String) item[index++]);
            this.setPtAreasOfImp((String) item[index++]);
            this.setSeverity((String) item[index++]);
            this.setLikelihood((String) item[index++]);
            this.setRiskImpact((String) item[index++]);
            this.setRiskRatio((item[index] != null) ? ((BigDecimal) item[index]).longValue() : null);
            index++;
            this.setCaRequired((String) item[index++]);
            this.setCanumber((String) item[index++]);
            this.setCaStatus((String) item[index++]);
            this.setAction((String) item[index++]);
            this.setReEvalSeverity((String) item[index++]);
            this.setReEvalLikelihood((String) item[index++]);
            this.setReEvalRiskImpact((String) item[index++]);
            this.setReEvalRiskRatio((item[index] != null) ? ((BigDecimal) item[index]).longValue() : null);
            index++;
            this.setTaskComplete((String) item[index++]);
            this.setDateCompleted((Date) item[index++]);
            this.setCompletedBy((String) item[index++]);
            this.setTaskRevision((item[index] != null) ? ((BigDecimal) item[index]).longValue() : 0);
                index++;
            this.setTaskWhoModified((String) item[index++]);
            this.setTaskDateModified((Date) item[index++]);
            this.setTaskAssignTo((String) item[index++]);
            this.setTaskOwner((String) item[index++]);
            this.setDateActionDue((Date) item[index++]);
            this.setTaskDateExtended((Date) item[index++]);
            this.setTaskExtendedBy((String) item[index++]);
            this.setTaskNextEscDate((Date) item[index++]);
            this.setTaskLastEscLoginid((String) item[index++]);
            this.setTaskLastEscDate((Date) item[index++]);
            this.setTaskSequence((item[index] != null) ? ((BigDecimal) item[index]).longValue() : 0);
            index++;
            this.setTaskEscsn((item[index] != null) ? ((BigDecimal) item[index]).longValue() : 0);
            index++;
        }
        this.setRiskPriorityMedThres((item[index] != null) ? ((BigDecimal) item[index]).longValue() : 0);
        index++;
        this.setRiskPriorityHighThres((item[index] != null) ? ((BigDecimal) item[index]).longValue() : 0);
        index++;
        this.setRiskPriorityExtrThres((item[index] != null) ? ((BigDecimal) item[index]).longValue() : 0);
        index++;
        this.setRiskPriorityLowColor((String) item[index++]);
        this.setRiskPriorityMedColor((String) item[index++]);
        this.setRiskPriorityHighColor((String) item[index++]);
        this.setRiskPriorityExtrColor((String) item[index++]);
        this.setRskProjectDesc((String) item[index++]);


        if ( selects.size() > 0 ) {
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

    public long getRskTaskPlanPk() {
        return rskTaskPlanPk;
    }

    public void setRskTaskPlanPk(long rskTaskPlanPk) {
        this.rskTaskPlanPk = rskTaskPlanPk;
    }

    public long getTpsn() {
        return tpsn;
    }

    public void setTpsn(long tpsn) {
        this.tpsn = tpsn;
    }

    public String getCaRequired() {
        return caRequired;
    }

    public void setCaRequired(String caRequired) {
        this.caRequired = caRequired;
    }

    public String getCanumber() {
        return canumber;
    }

    public void setCanumber(String canumber) {
        this.canumber = canumber;
    }

    public String getCaStatus() {
        return caStatus;
    }

    public void setCaStatus(String caStatus) {
        this.caStatus = caStatus;
    }

    public String getAction() {
        return action;
    }

    public void setAction(String action) {
        this.action = action;
    }

    public String getTaskComplete() {
        return taskComplete;
    }

    public void setTaskComplete(String taskComplete) {
        this.taskComplete = taskComplete;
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

    public long getTaskRevision() {
        return taskRevision;
    }

    public void setTaskRevision(long taskRevision) {
        this.taskRevision = taskRevision;
    }

    public String getTaskWhoModified() {
        return taskWhoModified;
    }

    public void setTaskWhoModified(String taskWhoModified) {
        this.taskWhoModified = taskWhoModified;
    }

    public Date getTaskDateModified() {
        return taskDateModified;
    }

    public void setTaskDateModified(Date taskDateModified) {
        this.taskDateModified = taskDateModified;
    }

    public String getTaskAssignTo() {
        return taskAssignTo;
    }

    public void setTaskAssignTo(String taskAssignTo) {
        this.taskAssignTo = taskAssignTo;
    }

    public String getTaskOwner() {
        return taskOwner;
    }

    public void setTaskOwner(String taskOwner) {
        this.taskOwner = taskOwner;
    }

    public Date getDateActionDue() {
        return dateActionDue;
    }

    public void setDateActionDue(Date dateActionDue) {
        this.dateActionDue = dateActionDue;
    }

    public Date getTaskDateExtended() {
        return taskDateExtended;
    }

    public void setTaskDateExtended(Date taskDateExtended) {
        this.taskDateExtended = taskDateExtended;
    }

    public String getTaskExtendedBy() {
        return taskExtendedBy;
    }

    public void setTaskExtendedBy(String taskExtendedBy) {
        this.taskExtendedBy = taskExtendedBy;
    }

    public Date getTaskNextEscDate() {
        return taskNextEscDate;
    }

    public void setTaskNextEscDate(Date taskNextEscDate) {
        this.taskNextEscDate = taskNextEscDate;
    }

    public String getTaskLastEscLoginid() {
        return taskLastEscLoginid;
    }

    public void setTaskLastEscLoginid(String taskLastEscLoginid) {
        this.taskLastEscLoginid = taskLastEscLoginid;
    }

    public Date getTaskLastEscDate() {
        return taskLastEscDate;
    }

    public void setTaskLastEscDate(Date taskLastEscDate) {
        this.taskLastEscDate = taskLastEscDate;
    }

    public Long getTaskSequence() {
        return taskSequence;
    }

    public void setTaskSequence(Long taskSequence) {
        this.taskSequence = taskSequence;
    }

    public Long getTaskEscsn() {
        return taskEscsn;
    }

    public void setTaskEscsn(Long taskEscsn) {
        this.taskEscsn = taskEscsn;
    }

    public Long getRiskPriorityMedThres() {
        return riskPriorityMedThres;
    }

    public void setRiskPriorityMedThres(Long riskPriorityMedThres) {
        this.riskPriorityMedThres = riskPriorityMedThres;
    }

    public Long getRiskPriorityHighThres() {
        return riskPriorityHighThres;
    }

    public void setRiskPriorityHighThres(Long riskPriorityHighThres) {
        this.riskPriorityHighThres = riskPriorityHighThres;
    }

    public Long getRiskPriorityExtrThres() {
        return riskPriorityExtrThres;
    }

    public void setRiskPriorityExtrThres(Long riskPriorityExtrThres) {
        this.riskPriorityExtrThres = riskPriorityExtrThres;
    }

    public String getRiskPriorityLowColor() {
        return riskPriorityLowColor;
    }

    public void setRiskPriorityLowColor(String riskPriorityLowColor) {
        this.riskPriorityLowColor = riskPriorityLowColor;
    }

    public String getRiskPriorityMedColor() {
        return riskPriorityMedColor;
    }

    public void setRiskPriorityMedColor(String riskPriorityMedColor) {
        this.riskPriorityMedColor = riskPriorityMedColor;
    }

    public String getRiskPriorityHighColor() {
        return riskPriorityHighColor;
    }

    public void setRiskPriorityHighColor(String riskPriorityHighColor) {
        this.riskPriorityHighColor = riskPriorityHighColor;
    }

    public String getRiskPriorityExtrColor() {
        return riskPriorityExtrColor;
    }

    public void setRiskPriorityExtrColor(String riskPriorityExtrColor) {
        this.riskPriorityExtrColor = riskPriorityExtrColor;
    }

    public String getRisk() {
        return risk;
    }

    public void setRisk(String risk) {
        this.risk = risk;
    }

    public String getPtAreasOfImp() {
        return ptAreasOfImp;
    }

    public void setPtAreasOfImp(String ptAreasOfImp) {
        this.ptAreasOfImp = ptAreasOfImp;
    }

    public String getSeverity() {
        return severity;
    }

    public void setSeverity(String severity) {
        this.severity = severity;
    }

    public String getLikelihood() {
        return likelihood;
    }

    public void setLikelihood(String likelihood) {
        this.likelihood = likelihood;
    }

    public String getRiskImpact() {
        return riskImpact;
    }

    public void setRiskImpact(String riskImpact) {
        this.riskImpact = riskImpact;
    }

    public Long getRiskRatio() {
        return riskRatio;
    }

    public void setRiskRatio(Long riskRatio) {
        this.riskRatio = riskRatio;
    }

    public String getReEvalSeverity() {
        return reEvalSeverity;
    }

    public void setReEvalSeverity(String reEvalSeverity) {
        this.reEvalSeverity = reEvalSeverity;
    }

    public String getReEvalLikelihood() {
        return reEvalLikelihood;
    }

    public void setReEvalLikelihood(String reEvalLikelihood) {
        this.reEvalLikelihood = reEvalLikelihood;
    }

    public String getReEvalRiskImpact() {
        return reEvalRiskImpact;
    }

    public void setReEvalRiskImpact(String reEvalRiskImpact) {
        this.reEvalRiskImpact = reEvalRiskImpact;
    }

    public Long getReEvalRiskRatio() {
        return reEvalRiskRatio;
    }

    public void setReEvalRiskRatio(Long reEvalRiskRatio) {
        this.reEvalRiskRatio = reEvalRiskRatio;
    }

    public String getRskProjectDesc() {
        return rskProjectDesc;
    }

    public void setRskProjectDesc(String rskProjectDesc) {
        this.rskProjectDesc = rskProjectDesc;
    }

    // Task Planning Detail getters and setters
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

    public Long getPercentComplete() {
        return percentComplete;
    }

    public void setPercentComplete(Long percentComplete) {
        this.percentComplete = percentComplete;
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

    public Date getScheduledStartDate() {
        return scheduledStartDate;
    }

    public void setScheduledStartDate(Date scheduledStartDate) {
        this.scheduledStartDate = scheduledStartDate;
    }

    public Long getDaysRequired() {
        return daysRequired;
    }

    public void setDaysRequired(Long daysRequired) {
        this.daysRequired = daysRequired;
    }

    public String getExtendedBy() {
        return extendedBy;
    }

    public void setExtendedBy(String extendedBy) {
        this.extendedBy = extendedBy;
    }

    public Long getTaskPlanRevision() {
        return taskPlanRevision;
    }

    public void setTaskPlanRevision(Long taskPlanRevision) {
        this.taskPlanRevision = taskPlanRevision;
    }

    public Date getTaskPlanDateModified() {
        return taskPlanDateModified;
    }

    public void setTaskPlanDateModified(Date taskPlanDateModified) {
        this.taskPlanDateModified = taskPlanDateModified;
    }

    public String getTaskPlanWhoModified() {
        return taskPlanWhoModified;
    }

    public void setTaskPlanWhoModified(String taskPlanWhoModified) {
        this.taskPlanWhoModified = taskPlanWhoModified;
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
}
