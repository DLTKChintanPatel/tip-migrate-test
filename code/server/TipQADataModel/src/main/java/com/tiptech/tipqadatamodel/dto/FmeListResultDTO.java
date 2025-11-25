// LINT_TAG 44D9205D2B262057097F1592FBE3B2A2BF1B38647D1E0E331ECE9CEDC3307E94
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.FmeRecord;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

public class FmeListResultDTO extends FmeRecord {

    private String assignedToName;
    private String authorName;
    private String partDescription;
    private String customerName;
    private String supplierName;
    private Boolean isFmeViewOnly;

    private long fmeTaskPlanPk;
    private long tpsn;
    private String item;
    private String functions;
    private String requirements;
    private String failureMode;
    private String effects;
    private Long severity;
    private String klass;
    private String causes;
    private String preventionControl;
    private Long occurrence;
    private String detectionControl;
    private Long detection;
    private String caRequired;
    private String canumber;
    private Long rpn;
    private String action;
    private Long reEvalSeverity;
    private Long reEvalOccurrence;
    private Long reEvalDetection;
    private Long reEvalRpn;
    private String taskComplete;
    private Date dateCompleted;
    private String completedBy;
    private long taskRevision;
    private String taskWhoModified;
    private Date taskDateModified;
    private String taskAssignTo;
    private Date dateActionDue;
    private Date taskDateExtended;
    private String taskExtendedBy;
    private Date taskNextEscDate;
    private String taskLastEscLoginid;
    private Date taskLastEscDate;
    private Long taskSequence;
    private String operation;
    private String step;
    private Long taskEscsn;

    private Long riskPriorityMedThres;
    private Long riskPriorityHighThres;
    private Long riskPriorityExtrThres;
    private String riskPriorityLowColor;
    private String riskPriorityMedColor;
    private String riskPriorityHighColor;
    private String riskPriorityExtrColor;
    
    private String fmeProjectDesc;


    private List<CustomDataDTO> additionalFields;

    public FmeListResultDTO() {
    }

    public FmeListResultDTO(Object [] item, List<SelectDTO> selects, DateUtils dateUtils) {
        int index = 0;
        this.setFmesn(((BigDecimal) item[index++]).longValue());
        this.setFmenumber((String) item[index++]);
        this.setFmeStatus((String) item[index++]);
        this.setFmeSummary((String) item[index++]);
        this.setFmeDateCreat((Date) item[index++]);
        this.setFmeInspector((String) item[index++]);
        this.setAuthorName(StringHelper.getConcatenatedString((String) item[index++], (String) item[index++]));
        this.setFmeWhoResp((String) item[index++]);
        this.setAssignedToName(StringHelper.getConcatenatedString((String) item[index++], (String) item[index++]));
        this.setFmePn((String) item[index++]);
        this.setPartDescription((String) item[index++]);
        this.setFmePnRev((String) item[index++]);
        this.setFmeModelNumber((String) item[index++]);
        this.setCustomerNumber((String) item[index++]);
        this.setCustomerName((String) item[index++]);
        this.setSalesOrderNumber((String) item[index++]);
        this.setSalesOrderLineNumber((String) item[index++]);
        this.setFmeSupplier((String) item[index++]);
        this.setSupplierName((String) item[index++]);
        this.setSiteCode((String) item[index++]);
        this.setFmeSupPn((String) item[index++]);
        this.setFmePo((String) item[index++]);
        this.setFmeLn((item[index] != null) ? ((BigDecimal) item[index]).longValue() : null);
        index++;
        this.setReleaseNum((item[index] != null) ? ((BigDecimal) item[index]).longValue() : null);
        index++;
        this.setFmeDrawNum((String) item[index++]);
        this.setFmeDrawRev((String) item[index++]);
        this.setFmeContract((String) item[index++]);
        this.setFmeProject((String) item[index++]);
        this.setFmePriority((String) item[index++]);
        this.setFmeProgramcode((String) item[index++]);
        this.setFmePartCriticality((String) item[index++]);
        this.setProductGroup((String) item[index++]);
        this.setProductSubgroup((String) item[index++]);
        this.setMfgPartNumber((String) item[index++]);
        this.setPlanner((String) item[index++]);
        this.setFmeBuyer((String) item[index++]);
        this.setNextEscDate((Date) item[index++]);
        this.setLastEscLoginid((String) item[index++]);
        this.setFmeRev((String) item[index++]);
        this.setFmeType((String) item[index++]);
        this.setTypeRev((item[index] != null) ? ((BigDecimal) item[index]).longValue() : null);
        index++;
        this.setFmeStyle((String) item[index++]);
        this.setRevision(((BigDecimal) item[index++]).longValue());
        this.setWhoModified((String) item[index++]);
        this.setDateModified((Date) item[index++]);
        this.setBusinessUnit((String) item[index++]);
        this.setDueDate((Date) item[index++]);
        this.setOwner((String) item[index++]);
        this.setScheduleStatus((String) item[index++]);

        this.setFmeTaskPlanPk((item[index] != null) ? ((BigDecimal) item[index]).longValue() : 0);
        index++;
        this.setTpsn((item[index] != null) ? ((BigDecimal) item[index]).longValue() : 0);
        index++;
        this.setItem((String) item[index++]);
        this.setFunctions((String) item[index++]);
        this.setRequirements((String) item[index++]);
        this.setFailureMode((String) item[index++]);
        this.setEffects((String) item[index++]);
        this.setSeverity((item[index] != null) ? ((BigDecimal) item[index]).longValue() : null);
        index++;
        this.setKlass((String) item[index++]);
        this.setCauses((String) item[index++]);
        this.setPreventionControl((String) item[index++]);
        this.setOccurrence((item[index] != null) ? ((BigDecimal) item[index]).longValue() : null);
        index++;
        this.setDetectionControl((String) item[index++]);
        this.setDetection((item[index] != null) ? ((BigDecimal) item[index]).longValue() : null);
        index++;
        this.setCaRequired((String) item[index++]);
        this.setCanumber((String) item[index++]);
        this.setRpn((item[index] != null) ? ((BigDecimal) item[index]).longValue() : null);
        index++;
        this.setAction((String) item[index++]);
        this.setReEvalSeverity((item[index] != null) ? ((BigDecimal) item[index]).longValue() : null);
        index++;
        this.setReEvalOccurrence((item[index] != null) ? ((BigDecimal) item[index]).longValue() : null);
        index++;
        this.setReEvalDetection((item[index] != null) ? ((BigDecimal) item[index]).longValue() : null);
        index++;
        this.setReEvalRpn((item[index] != null) ? ((BigDecimal) item[index]).longValue() : null);
        index++;
        this.setTaskComplete((String) item[index++]);
        this.setDateCompleted((Date) item[index++]);
        this.setCompletedBy((String) item[index++]);
        this.setTaskRevision((item[index] != null) ? ((BigDecimal) item[index]).longValue() : 0);
        index++;
        this.setTaskWhoModified((String) item[index++]);
        this.setTaskDateModified((Date) item[index++]);
        this.setTaskAssignTo((String) item[index++]);
        this.setDateActionDue((Date) item[index++]);
        this.setTaskDateExtended((Date) item[index++]);
        this.setTaskExtendedBy((String) item[index++]);
        this.setTaskNextEscDate((Date) item[index++]);
        this.setTaskLastEscLoginid((String) item[index++]);
        this.setTaskLastEscDate((Date) item[index++]);
        this.setTaskSequence((item[index] != null) ? ((BigDecimal) item[index]).longValue() : 0);
        index++;
        this.setOperation((String) item[index++]);
        this.setStep((String) item[index++]);
        this.setTaskEscsn((item[index] != null) ? ((BigDecimal) item[index]).longValue() : 0);
        index++;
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
        this.setFmeProjectDesc((String) item[index++]);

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

    public Boolean getFmeViewOnly() {
        return isFmeViewOnly;
    }

    public void setFmeViewOnly(Boolean fmeViewOnly) {
        isFmeViewOnly = fmeViewOnly;
    }

    public long getFmeTaskPlanPk() {
        return fmeTaskPlanPk;
    }

    public void setFmeTaskPlanPk(long fmeTaskPlanPk) {
        this.fmeTaskPlanPk = fmeTaskPlanPk;
    }

    public long getTpsn() {
        return tpsn;
    }

    public void setTpsn(long tpsn) {
        this.tpsn = tpsn;
    }

    public String getItem() {
        return item;
    }

    public void setItem(String item) {
        this.item = item;
    }

    public String getFunctions() {
        return functions;
    }

    public void setFunctions(String functions) {
        this.functions = functions;
    }

    public String getRequirements() {
        return requirements;
    }

    public void setRequirements(String requirements) {
        this.requirements = requirements;
    }

    public String getFailureMode() {
        return failureMode;
    }

    public void setFailureMode(String failureMode) {
        this.failureMode = failureMode;
    }

    public String getEffects() {
        return effects;
    }

    public void setEffects(String effects) {
        this.effects = effects;
    }

    public Long getSeverity() {
        return severity;
    }

    public void setSeverity(Long severity) {
        this.severity = severity;
    }

    public String getKlass() {
        return klass;
    }

    public void setKlass(String klass) {
        this.klass = klass;
    }

    public String getCauses() {
        return causes;
    }

    public void setCauses(String causes) {
        this.causes = causes;
    }

    public String getPreventionControl() {
        return preventionControl;
    }

    public void setPreventionControl(String preventionControl) {
        this.preventionControl = preventionControl;
    }

    public Long getOccurrence() {
        return occurrence;
    }

    public void setOccurrence(Long occurrence) {
        this.occurrence = occurrence;
    }

    public String getDetectionControl() {
        return detectionControl;
    }

    public void setDetectionControl(String detectionControl) {
        this.detectionControl = detectionControl;
    }

    public Long getDetection() {
        return detection;
    }

    public void setDetection(Long detection) {
        this.detection = detection;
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

    public Long getRpn() {
        return rpn;
    }

    public void setRpn(Long rpn) {
        this.rpn = rpn;
    }

    public String getAction() {
        return action;
    }

    public void setAction(String action) {
        this.action = action;
    }

    public Long getReEvalSeverity() {
        return reEvalSeverity;
    }

    public void setReEvalSeverity(Long reEvalSeverity) {
        this.reEvalSeverity = reEvalSeverity;
    }

    public Long getReEvalOccurrence() {
        return reEvalOccurrence;
    }

    public void setReEvalOccurrence(Long reEvalOccurrence) {
        this.reEvalOccurrence = reEvalOccurrence;
    }

    public Long getReEvalDetection() {
        return reEvalDetection;
    }

    public void setReEvalDetection(Long reEvalDetection) {
        this.reEvalDetection = reEvalDetection;
    }

    public Long getReEvalRpn() {
        return reEvalRpn;
    }

    public void setReEvalRpn(Long reEvalRpn) {
        this.reEvalRpn = reEvalRpn;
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

    public String getOperation() {
        return operation;
    }

    public void setOperation(String operation) {
        this.operation = operation;
    }

    public String getStep() {
        return step;
    }

    public void setStep(String step) {
        this.step = step;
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

    public List<CustomDataDTO> getAdditionalFields() {
        return additionalFields;
    }

    public void setAdditionalFields(List<CustomDataDTO> additionalFields) {
        this.additionalFields = additionalFields;
    }

    public String getFmeProjectDesc() {
        return fmeProjectDesc;
    }

    public void setFmeProjectDesc(String fmeProjectDesc) {
        this.fmeProjectDesc = fmeProjectDesc;
    }
}
