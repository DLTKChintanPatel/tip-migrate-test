// LINT_TAG 9044EB44643D3ADF2B903661FD2FCEF48687ABD65E3D6C951B743C9FB8D392F4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

/**
 *
 * @author Anand
 */
public class CAListResultDTO extends Correct{
    
    private Boolean isCaViewOnly;
    private String assignedToName;
    private String authorName;
    private String supplierName;
    private String customerName;
    private String partOnHold;
    private long totalDelayMin;
    
    private String newCaLetter;
    private String caCategory;
    private String caCategoryDesc;
    private String processCode;
    private String processDesc;
    private String defectLocation;
    private String d2ProblemDefined;
    private String eraImplemented;
    private String eraPerformedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateEraComplete;
    private String containImplemented;
    private String containPerformedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateContainComplete;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateContainmentDue;
    private String wcaCaLetter;
    private String causeCode;
    private String causeLongDesc;
    private String correctCode;
    private String correctLongDesc;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date actionDueDate;
    private BigDecimal costOfQuality;
    private String detailTaskPlanReq;
    private String preventiveAction;
    private String correctiveAction;
    private String firstPassYield;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date firstPassApprovalDate;
    private String rcaDefined;
    private String rcaPerformedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateRcaDefined;
    private String pcaDefined;
    private String pcaPerformedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date datePcaDefined;
    private String humanFactorContribution;
    private String humanFactorCategory;
    private String subtierSupplier;
    private String wclCaLetter;
    private String teamRecognized;
    private String teamRecognizedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateTeamRecognized;
    
    private List<CustomDataDTO> additionalFields;

    public Boolean getIsCaViewOnly() {
        return isCaViewOnly;
    }

    public void setIsCaViewOnly(Boolean isCaViewOnly) {
        this.isCaViewOnly = isCaViewOnly;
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

    public String getSupplierName() {
        return supplierName;
    }

    public void setSupplierName(String supplierName) {
        this.supplierName = supplierName;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public String getPartOnHold() {
        return partOnHold;
    }

    public void setPartOnHold(String partOnHold) {
        this.partOnHold = partOnHold;
    }

    public long getTotalDelayMin() {
        return totalDelayMin;
    }

    public void setTotalDelayMin(long totalDelayMin) {
        this.totalDelayMin = totalDelayMin;
    }

    public String getNewCaLetter() {
        return newCaLetter;
    }

    public void setNewCaLetter(String newCaLetter) {
        this.newCaLetter = newCaLetter;
    }

    public String getCaCategory() {
        return caCategory;
    }

    public void setCaCategory(String caCategory) {
        this.caCategory = caCategory;
    }

    public String getCaCategoryDesc() {
        return caCategoryDesc;
    }

    public void setCaCategoryDesc(String caCategoryDesc) {
        this.caCategoryDesc = caCategoryDesc;
    }

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }

    public String getProcessDesc() {
        return processDesc;
    }

    public void setProcessDesc(String processDesc) {
        this.processDesc = processDesc;
    }

    public String getDefectLocation() {
        return defectLocation;
    }

    public void setDefectLocation(String defectLocation) {
        this.defectLocation = defectLocation;
    }

    public String getD2ProblemDefined() {
        return d2ProblemDefined;
    }

    public void setD2ProblemDefined(String d2ProblemDefined) {
        this.d2ProblemDefined = d2ProblemDefined;
    }

    public String getEraImplemented() {
        return eraImplemented;
    }

    public void setEraImplemented(String eraImplemented) {
        this.eraImplemented = eraImplemented;
    }

    public String getEraPerformedBy() {
        return eraPerformedBy;
    }

    public void setEraPerformedBy(String eraPerformedBy) {
        this.eraPerformedBy = eraPerformedBy;
    }

    public Date getDateEraComplete() {
        return dateEraComplete;
    }

    public void setDateEraComplete(Date dateEraComplete) {
        this.dateEraComplete = dateEraComplete;
    }

    public String getContainImplemented() {
        return containImplemented;
    }

    public void setContainImplemented(String containImplemented) {
        this.containImplemented = containImplemented;
    }

    public String getContainPerformedBy() {
        return containPerformedBy;
    }

    public void setContainPerformedBy(String containPerformedBy) {
        this.containPerformedBy = containPerformedBy;
    }

    public Date getDateContainComplete() {
        return dateContainComplete;
    }

    public void setDateContainComplete(Date dateContainComplete) {
        this.dateContainComplete = dateContainComplete;
    }

    public Date getDateContainmentDue() {
        return dateContainmentDue;
    }

    public void setDateContainmentDue(Date dateContainmentDue) {
        this.dateContainmentDue = dateContainmentDue;
    }

    public String getWcaCaLetter() {
        return wcaCaLetter;
    }

    public void setWcaCaLetter(String wcaCaLetter) {
        this.wcaCaLetter = wcaCaLetter;
    }

    public String getCauseCode() {
        return causeCode;
    }

    public void setCauseCode(String causeCode) {
        this.causeCode = causeCode;
    }

    public String getCauseLongDesc() {
        return causeLongDesc;
    }

    public void setCauseLongDesc(String causeLongDesc) {
        this.causeLongDesc = causeLongDesc;
    }

    public String getCorrectCode() {
        return correctCode;
    }

    public void setCorrectCode(String correctCode) {
        this.correctCode = correctCode;
    }

    public String getCorrectLongDesc() {
        return correctLongDesc;
    }

    public void setCorrectLongDesc(String correctLongDesc) {
        this.correctLongDesc = correctLongDesc;
    }

    public Date getActionDueDate() {
        return actionDueDate;
    }

    public void setActionDueDate(Date actionDueDate) {
        this.actionDueDate = actionDueDate;
    }

    public BigDecimal getCostOfQuality() {
        return costOfQuality;
    }

    public void setCostOfQuality(BigDecimal costOfQuality) {
        this.costOfQuality = costOfQuality;
    }

    public String getDetailTaskPlanReq() {
        return detailTaskPlanReq;
    }

    public void setDetailTaskPlanReq(String detailTaskPlanReq) {
        this.detailTaskPlanReq = detailTaskPlanReq;
    }

    public String getPreventiveAction() {
        return preventiveAction;
    }

    public void setPreventiveAction(String preventiveAction) {
        this.preventiveAction = preventiveAction;
    }

    public String getCorrectiveAction() {
        return correctiveAction;
    }

    public void setCorrectiveAction(String correctiveAction) {
        this.correctiveAction = correctiveAction;
    }

    public String getFirstPassYield() {
        return firstPassYield;
    }

    public void setFirstPassYield(String firstPassYield) {
        this.firstPassYield = firstPassYield;
    }

    public Date getFirstPassApprovalDate() {
        return firstPassApprovalDate;
    }

    public void setFirstPassApprovalDate(Date firstPassApprovalDate) {
        this.firstPassApprovalDate = firstPassApprovalDate;
    }

    public String getRcaDefined() {
        return rcaDefined;
    }

    public void setRcaDefined(String rcaDefined) {
        this.rcaDefined = rcaDefined;
    }

    public String getRcaPerformedBy() {
        return rcaPerformedBy;
    }

    public void setRcaPerformedBy(String rcaPerformedBy) {
        this.rcaPerformedBy = rcaPerformedBy;
    }

    public Date getDateRcaDefined() {
        return dateRcaDefined;
    }

    public void setDateRcaDefined(Date dateRcaDefined) {
        this.dateRcaDefined = dateRcaDefined;
    }

    public String getPcaDefined() {
        return pcaDefined;
    }

    public void setPcaDefined(String pcaDefined) {
        this.pcaDefined = pcaDefined;
    }

    public String getPcaPerformedBy() {
        return pcaPerformedBy;
    }

    public void setPcaPerformedBy(String pcaPerformedBy) {
        this.pcaPerformedBy = pcaPerformedBy;
    }

    public Date getDatePcaDefined() {
        return datePcaDefined;
    }

    public void setDatePcaDefined(Date datePcaDefined) {
        this.datePcaDefined = datePcaDefined;
    }

    public String getHumanFactorContribution() {
        return humanFactorContribution;
    }

    public void setHumanFactorContribution(String humanFactorContribution) {
        this.humanFactorContribution = humanFactorContribution;
    }

    public String getHumanFactorCategory() {
        return humanFactorCategory;
    }

    public void setHumanFactorCategory(String humanFactorCategory) {
        this.humanFactorCategory = humanFactorCategory;
    }

    public String getSubtierSupplier() {
        return subtierSupplier;
    }

    public void setSubtierSupplier(String subtierSupplier) {
        this.subtierSupplier = subtierSupplier;
    }

    public String getWclCaLetter() {
        return wclCaLetter;
    }

    public void setWclCaLetter(String wclCaLetter) {
        this.wclCaLetter = wclCaLetter;
    }

    public String getTeamRecognized() {
        return teamRecognized;
    }

    public void setTeamRecognized(String teamRecognized) {
        this.teamRecognized = teamRecognized;
    }

    public String getTeamRecognizedBy() {
        return teamRecognizedBy;
    }

    public void setTeamRecognizedBy(String teamRecognizedBy) {
        this.teamRecognizedBy = teamRecognizedBy;
    }

    public Date getDateTeamRecognized() {
        return dateTeamRecognized;
    }

    public void setDateTeamRecognized(Date dateTeamRecognized) {
        this.dateTeamRecognized = dateTeamRecognized;
    }

    public List<CustomDataDTO> getAdditionalFields() {
        return additionalFields;
    }

    public void setAdditionalFields(List<CustomDataDTO> additionalFields) {
        this.additionalFields = additionalFields;
    }
     
}
