// LINT_TAG AB339CB3D94D5B80D558ECE175FF3589E5B540BD99ACAB157BAF06B0EF4D065B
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
    private String wcaFirstPassYield;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date wcaFirstPassApprovalDate;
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
    
    private BigDecimal totalCostIncurred;
    private BigDecimal totalCostRecovered;
    private BigDecimal recoveryPct;
    
    private String workCenterDesc;
    
    private String proprietary;
    private String countryCode;

    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateEffectivenessDue;

    private String caProjectDesc;

    private Long totalCount;
    private String compositeKey;
    
    public String getWorkCenterDesc() {
        return workCenterDesc;
    }

    public void setWorkCenterDesc(String workCenterDesc) {
        this.workCenterDesc = workCenterDesc;
    }
    
//    private String caDeptResp;
//    private String caModelNumber;
//    private String caDrawNum;
//    private String caDrawRev;
//    private BigDecimal caEffectQty;
//    private BigDecimal caReinOh;
//    private BigDecimal caReinAcc;
//    private BigDecimal caReinDiscr;
//    private String caFlwWho;
//    @JsonSerialize(using=JsonDateSerializer.class)
//    @JsonDeserialize(using=JsonDateDeserializer.class)
//    private Date customerDueDate;
//    @JsonSerialize(using=JsonDateSerializer.class)
//    @JsonDeserialize(using=JsonDateDeserializer.class)
//    private Date dateSubmitToCust;
//    private String modLinkFrom;
//    private Long modLinkSn;
//    private String caEndItemSn;
//    private String fracasIdentifier;
//    @JsonSerialize(using=JsonDateSerializer.class)
//    @JsonDeserialize(using=JsonDateDeserializer.class)
//    private Date nextEscDate;
//    private String lastEscLoginid;
//    private String customerCanumber;
//    private String caPartCriticality;
//    private String productGroup;
//    private String productSubgroup;
//    private String workSupervisor;
//    private String lotNumber;
//    private String firstPassYield;
//    @JsonSerialize(using=JsonDateSerializer.class)
//    @JsonDeserialize(using=JsonDateDeserializer.class)
//    private Date firstPassApprovalDate;
//    private String workCenter;
//    private String pcaEffectivityVerified;
//    private String pcaVerifiedBy;
//    @JsonSerialize(using=JsonDateSerializer.class)
//    @JsonDeserialize(using=JsonDateDeserializer.class)
//    private Date datePcaVerified;
//    private String effectVerified;
//    private String effectVerifiedBy;
//    @JsonSerialize(using=JsonDateSerializer.class)
//    @JsonDeserialize(using=JsonDateDeserializer.class)
//    private Date dateEffectVerified;
//    private String caDocumentPriority;
//    private String salesOrderNumber;
//    private String salesOrderLineNumber;
    
    private List<CustomDataDTO> additionalFields;

    @Override
    public Date getDateEffectivenessDue() {
        return dateEffectivenessDue;
    }

    @Override
    public void setDateEffectivenessDue(Date dateEffectivenessDue) {
        this.dateEffectivenessDue = dateEffectivenessDue;
    }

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

    public String getWcaFirstPassYield() {
        return wcaFirstPassYield;
    }

    public void setWcaFirstPassYield(String wcaFirstPassYield) {
        this.wcaFirstPassYield = wcaFirstPassYield;
    }

    public Date getWcaFirstPassApprovalDate() {
        return wcaFirstPassApprovalDate;
    }

    public void setWcaFirstPassApprovalDate(Date wcaFirstPassApprovalDate) {
        this.wcaFirstPassApprovalDate = wcaFirstPassApprovalDate;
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

    public BigDecimal getTotalCostIncurred() {
        return totalCostIncurred;
    }

    public void setTotalCostIncurred(BigDecimal totalCostIncurred) {
        this.totalCostIncurred = totalCostIncurred;
    }

    public BigDecimal getTotalCostRecovered() {
        return totalCostRecovered;
    }

    public void setTotalCostRecovered(BigDecimal totalCostRecovered) {
        this.totalCostRecovered = totalCostRecovered;
    }

    public BigDecimal getRecoveryPct() {
        return recoveryPct;
    }

    public void setRecoveryPct(BigDecimal recoveryPct) {
        this.recoveryPct = recoveryPct;
    }

    public String getProprietary() {
        return proprietary;
    }

    public void setProprietary(String proprietary) {
        this.proprietary = proprietary;
    }

    public String getCountryCode() {
        return countryCode;
    }

    public void setCountryCode(String countryCode) {
        this.countryCode = countryCode;
    }
    
//
//    public String getCaDeptResp() {
//        return caDeptResp;
//    }
//
//    public void setCaDeptResp(String caDeptResp) {
//        this.caDeptResp = caDeptResp;
//    }
//
//    public String getCaModelNumber() {
//        return caModelNumber;
//    }
//
//    public void setCaModelNumber(String caModelNumber) {
//        this.caModelNumber = caModelNumber;
//    }
//
//    public String getCaDrawNum() {
//        return caDrawNum;
//    }
//
//    public void setCaDrawNum(String caDrawNum) {
//        this.caDrawNum = caDrawNum;
//    }
//
//    public String getCaDrawRev() {
//        return caDrawRev;
//    }
//
//    public void setCaDrawRev(String caDrawRev) {
//        this.caDrawRev = caDrawRev;
//    }
//
//    public BigDecimal getCaEffectQty() {
//        return caEffectQty;
//    }
//
//    public void setCaEffectQty(BigDecimal caEffectQty) {
//        this.caEffectQty = caEffectQty;
//    }
//
//    public BigDecimal getCaReinOh() {
//        return caReinOh;
//    }
//
//    public void setCaReinOh(BigDecimal caReinOh) {
//        this.caReinOh = caReinOh;
//    }
//
//    public BigDecimal getCaReinAcc() {
//        return caReinAcc;
//    }
//
//    public void setCaReinAcc(BigDecimal caReinAcc) {
//        this.caReinAcc = caReinAcc;
//    }
//
//    public BigDecimal getCaReinDiscr() {
//        return caReinDiscr;
//    }
//
//    public void setCaReinDiscr(BigDecimal caReinDiscr) {
//        this.caReinDiscr = caReinDiscr;
//    }
//
//    public String getCaFlwWho() {
//        return caFlwWho;
//    }
//
//    public void setCaFlwWho(String caFlwWho) {
//        this.caFlwWho = caFlwWho;
//    }
//
//    public Date getCustomerDueDate() {
//        return customerDueDate;
//    }
//
//    public void setCustomerDueDate(Date customerDueDate) {
//        this.customerDueDate = customerDueDate;
//    }
//
//    public Date getDateSubmitToCust() {
//        return dateSubmitToCust;
//    }
//
//    public void setDateSubmitToCust(Date dateSubmitToCust) {
//        this.dateSubmitToCust = dateSubmitToCust;
//    }
//
//    public String getModLinkFrom() {
//        return modLinkFrom;
//    }
//
//    public void setModLinkFrom(String modLinkFrom) {
//        this.modLinkFrom = modLinkFrom;
//    }
//
//    public Long getModLinkSn() {
//        return modLinkSn;
//    }
//
//    public void setModLinkSn(Long modLinkSn) {
//        this.modLinkSn = modLinkSn;
//    }
//
//    public String getCaEndItemSn() {
//        return caEndItemSn;
//    }
//
//    public void setCaEndItemSn(String caEndItemSn) {
//        this.caEndItemSn = caEndItemSn;
//    }
//
//    public String getFracasIdentifier() {
//        return fracasIdentifier;
//    }
//
//    public void setFracasIdentifier(String fracasIdentifier) {
//        this.fracasIdentifier = fracasIdentifier;
//    }
//
//    public Date getNextEscDate() {
//        return nextEscDate;
//    }
//
//    public void setNextEscDate(Date nextEscDate) {
//        this.nextEscDate = nextEscDate;
//    }
//
//    public String getLastEscLoginid() {
//        return lastEscLoginid;
//    }
//
//    public void setLastEscLoginid(String lastEscLoginid) {
//        this.lastEscLoginid = lastEscLoginid;
//    }
//
//    public String getCustomerCanumber() {
//        return customerCanumber;
//    }
//
//    public void setCustomerCanumber(String customerCanumber) {
//        this.customerCanumber = customerCanumber;
//    }
//
//    public String getCaPartCriticality() {
//        return caPartCriticality;
//    }
//
//    public void setCaPartCriticality(String caPartCriticality) {
//        this.caPartCriticality = caPartCriticality;
//    }
//
//    public String getProductGroup() {
//        return productGroup;
//    }
//
//    public void setProductGroup(String productGroup) {
//        this.productGroup = productGroup;
//    }
//
//    public String getProductSubgroup() {
//        return productSubgroup;
//    }
//
//    public void setProductSubgroup(String productSubgroup) {
//        this.productSubgroup = productSubgroup;
//    }
//
//    public String getWorkSupervisor() {
//        return workSupervisor;
//    }
//
//    public void setWorkSupervisor(String workSupervisor) {
//        this.workSupervisor = workSupervisor;
//    }
//
//    public String getLotNumber() {
//        return lotNumber;
//    }
//
//    public void setLotNumber(String lotNumber) {
//        this.lotNumber = lotNumber;
//    }
//
//    public String getFirstPassYield() {
//        return firstPassYield;
//    }
//
//    public void setFirstPassYield(String firstPassYield) {
//        this.firstPassYield = firstPassYield;
//    }
//
//    public Date getFirstPassApprovalDate() {
//        return firstPassApprovalDate;
//    }
//
//    public void setFirstPassApprovalDate(Date firstPassApprovalDate) {
//        this.firstPassApprovalDate = firstPassApprovalDate;
//    }
//
//    public String getWorkCenter() {
//        return workCenter;
//    }
//
//    public void setWorkCenter(String workCenter) {
//        this.workCenter = workCenter;
//    }
//
//    public String getPcaEffectivityVerified() {
//        return pcaEffectivityVerified;
//    }
//
//    public void setPcaEffectivityVerified(String pcaEffectivityVerified) {
//        this.pcaEffectivityVerified = pcaEffectivityVerified;
//    }
//
//    public String getPcaVerifiedBy() {
//        return pcaVerifiedBy;
//    }
//
//    public void setPcaVerifiedBy(String pcaVerifiedBy) {
//        this.pcaVerifiedBy = pcaVerifiedBy;
//    }
//
//    public Date getDatePcaVerified() {
//        return datePcaVerified;
//    }
//
//    public void setDatePcaVerified(Date datePcaVerified) {
//        this.datePcaVerified = datePcaVerified;
//    }
//
//    public String getEffectVerified() {
//        return effectVerified;
//    }
//
//    public void setEffectVerified(String effectVerified) {
//        this.effectVerified = effectVerified;
//    }
//
//    public String getEffectVerifiedBy() {
//        return effectVerifiedBy;
//    }
//
//    public void setEffectVerifiedBy(String effectVerifiedBy) {
//        this.effectVerifiedBy = effectVerifiedBy;
//    }
//
//    public Date getDateEffectVerified() {
//        return dateEffectVerified;
//    }
//
//    public void setDateEffectVerified(Date dateEffectVerified) {
//        this.dateEffectVerified = dateEffectVerified;
//    }
//
//    public String getCaDocumentPriority() {
//        return caDocumentPriority;
//    }
//
//    public void setCaDocumentPriority(String caDocumentPriority) {
//        this.caDocumentPriority = caDocumentPriority;
//    }
//
//    public String getSalesOrderNumber() {
//        return salesOrderNumber;
//    }
//
//    public void setSalesOrderNumber(String salesOrderNumber) {
//        this.salesOrderNumber = salesOrderNumber;
//    }
//
//    public String getSalesOrderLineNumber() {
//        return salesOrderLineNumber;
//    }
//
//    public void setSalesOrderLineNumber(String salesOrderLineNumber) {
//        this.salesOrderLineNumber = salesOrderLineNumber;
//    }

    public List<CustomDataDTO> getAdditionalFields() {
        return additionalFields;
    }

    public void setAdditionalFields(List<CustomDataDTO> additionalFields) {
        this.additionalFields = additionalFields;
    }

    public String getCaProjectDesc() {
        return caProjectDesc;
    }

    public void setCaProjectDesc(String caProjectDesc) {
        this.caProjectDesc = caProjectDesc;
    }

    public Long getTotalCount() {
        return totalCount;
    }

    public void setTotalCount(Long totalCount) {
        this.totalCount = totalCount;
    }

    public String getCompositeKey() {
        return compositeKey;
    }

    public void setCompositeKey(String compositeKey) {
        this.compositeKey = compositeKey;
    }
    
}
