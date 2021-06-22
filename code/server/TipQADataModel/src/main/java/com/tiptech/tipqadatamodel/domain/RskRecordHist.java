// LINT_TAG D94E2B3167CB8EBE2B8A0A186CD7A85B2C9629108CAF3350E04402846E20081D

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;


public class RskRecordHist extends DomainBase {
    private long rsksn;
    private String rsknumber;
    private String rskStatus;
    private String rskWhoResp;
    private String rskDeptResp;
    private String rskType;
    private Long typeRev;
    private String rskRev;
    private String rskSummary;
    private String rskPo;
    private Long rskLn;
    private Long releaseNum;
    private String rskSupPn;
    private String rskSupplier;
    private String siteCode;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date rskDateCreat;
    private String mfgPartNumber;
    private String rskPn;
    private String rskPnRev;
    private String rskCommodity;
    private String rskModelNumber;
    private String rskPartCriticality;
    private String rskMslLevel;
    private String productGroup;
    private String productSubgroup;
    private String alternate;
    private String rskContract;
    private String rskProject;
    private String rskPriority;
    private String rskProgramcode;
    private String rskDrawNum;
    private String rskDrawRev;
    private String planner;
    private String rskBuyer;
    private String rskInspector;
    private String whoModified;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date dateModified;
    private String customerNumber;
    private String salesOrderNumber;
    private String salesOrderLineNumber;
  @JsonSerialize(using= JsonDateDetailedSerializer.class)
  @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date dueDate;
  @JsonSerialize(using= JsonDateDetailedSerializer.class)
  @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date rskExtension;
    private String scheduleStatus;
    private String category;
    private String owner;
    private long processingMtsn;
    private long processingAttachGrp;
    private String isProcessingTextRevised;
    private String isProcessingAttachRevised;
    private Long riskMtsn;
    private long riskAttachmentGrp;
    private String riskAssessmentLevel;
    private String riskCompleted;
    private String riskCompletedBy;
    private String isRiskTextRevised;
    private String isRiskAttachmentRevised;
  @JsonSerialize(using= JsonDateDetailedSerializer.class)
  @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date dateRiskCompleted;
    private String taskPlanComplete;
    private Long approvalMtsn;
    private long attachGrpAppr;
    private String isApprovalTextRevised;
    private String isApprovalAttachmentRevised;
    private String rskDocumentCompleted;
    private long closureMtsn;
    private long closureAttachmentGrp;
    private String isClosureTextRevised;
    private String isClosureAttachmentRevised;
  @JsonSerialize(using= JsonDateDetailedSerializer.class)
  @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date processDateWp;
  @JsonSerialize(using= JsonDateDetailedSerializer.class)
  @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date processDateAppr;
  @JsonSerialize(using= JsonDateDetailedSerializer.class)
  @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date processDateWcl;
  @JsonSerialize(using= JsonDateDetailedSerializer.class)
  @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date processDateCls;
  @JsonSerialize(using= JsonDateDetailedSerializer.class)
  @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date nextEscDate;
    private String lastEscLoginid;
    private String businessUnit;
    private long revision;
    private long rskRecordHistPk;

  public long getRsksn() {
    return rsksn;
  }

  public void setRsksn(long rsksn) {
    this.rsksn = rsksn;
  }

  public String getRsknumber() {
    return rsknumber;
  }

  public void setRsknumber(String rsknumber) {
    this.rsknumber = rsknumber;
  }

  public String getRskStatus() {
    return rskStatus;
  }

  public void setRskStatus(String rskStatus) {
    this.rskStatus = rskStatus;
  }

  public String getRskWhoResp() {
    return rskWhoResp;
  }

  public void setRskWhoResp(String rskWhoResp) {
    this.rskWhoResp = rskWhoResp;
  }

  public String getRskDeptResp() {
    return rskDeptResp;
  }

  public void setRskDeptResp(String rskDeptResp) {
    this.rskDeptResp = rskDeptResp;
  }

  public String getRskType() {
    return rskType;
  }

  public void setRskType(String rskType) {
    this.rskType = rskType;
  }

  public Long getTypeRev() {
    return typeRev;
  }

  public void setTypeRev(Long typeRev) {
    this.typeRev = typeRev;
  }

  public String getRskRev() {
    return rskRev;
  }

  public void setRskRev(String rskRev) {
    this.rskRev = rskRev;
  }

  public String getRskSummary() {
    return rskSummary;
  }

  public void setRskSummary(String rskSummary) {
    this.rskSummary = rskSummary;
  }

  public String getRskPo() {
    return rskPo;
  }

  public void setRskPo(String rskPo) {
    this.rskPo = rskPo;
  }

  public Long getRskLn() {
    return rskLn;
  }

  public void setRskLn(Long rskLn) {
    this.rskLn = rskLn;
  }

  public Long getReleaseNum() {
    return releaseNum;
  }

  public void setReleaseNum(Long releaseNum) {
    this.releaseNum = releaseNum;
  }

  public String getRskSupPn() {
    return rskSupPn;
  }

  public void setRskSupPn(String rskSupPn) {
    this.rskSupPn = rskSupPn;
  }

  public String getRskSupplier() {
    return rskSupplier;
  }

  public void setRskSupplier(String rskSupplier) {
    this.rskSupplier = rskSupplier;
  }

  public String getSiteCode() {
    return siteCode;
  }

  public void setSiteCode(String siteCode) {
    this.siteCode = siteCode;
  }

  public Date getRskDateCreat() {
    return rskDateCreat;
  }

  public void setRskDateCreat(Date rskDateCreat) {
    this.rskDateCreat = rskDateCreat;
  }

  public String getMfgPartNumber() {
    return mfgPartNumber;
  }

  public void setMfgPartNumber(String mfgPartNumber) {
    this.mfgPartNumber = mfgPartNumber;
  }

  public String getRskPn() {
    return rskPn;
  }

  public void setRskPn(String rskPn) {
    this.rskPn = rskPn;
  }

  public String getRskPnRev() {
    return rskPnRev;
  }

  public void setRskPnRev(String rskPnRev) {
    this.rskPnRev = rskPnRev;
  }

  public String getRskCommodity() {
    return rskCommodity;
  }

  public void setRskCommodity(String rskCommodity) {
    this.rskCommodity = rskCommodity;
  }

  public String getRskModelNumber() {
    return rskModelNumber;
  }

  public void setRskModelNumber(String rskModelNumber) {
    this.rskModelNumber = rskModelNumber;
  }

  public String getRskPartCriticality() {
    return rskPartCriticality;
  }

  public void setRskPartCriticality(String rskPartCriticality) {
    this.rskPartCriticality = rskPartCriticality;
  }

  public String getRskMslLevel() {
    return rskMslLevel;
  }

  public void setRskMslLevel(String rskMslLevel) {
    this.rskMslLevel = rskMslLevel;
  }

  public String getProductGroup() {
    return productGroup;
  }

  public void setProductGroup(String productGroup) {
    this.productGroup = productGroup;
  }

  public String getProductSubgroup() {
    return productSubgroup;
  }

  public void setProductSubgroup(String productSubgroup) {
    this.productSubgroup = productSubgroup;
  }

  public String getAlternate() {
    return alternate;
  }

  public void setAlternate(String alternate) {
    this.alternate = alternate;
  }

  public String getRskContract() {
    return rskContract;
  }

  public void setRskContract(String rskContract) {
    this.rskContract = rskContract;
  }

  public String getRskProject() {
    return rskProject;
  }

  public void setRskProject(String rskProject) {
    this.rskProject = rskProject;
  }

  public String getRskPriority() {
    return rskPriority;
  }

  public void setRskPriority(String rskPriority) {
    this.rskPriority = rskPriority;
  }

  public String getRskProgramcode() {
    return rskProgramcode;
  }

  public void setRskProgramcode(String rskProgramcode) {
    this.rskProgramcode = rskProgramcode;
  }

  public String getRskDrawNum() {
    return rskDrawNum;
  }

  public void setRskDrawNum(String rskDrawNum) {
    this.rskDrawNum = rskDrawNum;
  }

  public String getRskDrawRev() {
    return rskDrawRev;
  }

  public void setRskDrawRev(String rskDrawRev) {
    this.rskDrawRev = rskDrawRev;
  }

  public String getPlanner() {
    return planner;
  }

  public void setPlanner(String planner) {
    this.planner = planner;
  }

  public String getRskBuyer() {
    return rskBuyer;
  }

  public void setRskBuyer(String rskBuyer) {
    this.rskBuyer = rskBuyer;
  }

  public String getRskInspector() {
    return rskInspector;
  }

  public void setRskInspector(String rskInspector) {
    this.rskInspector = rskInspector;
  }

  public String getWhoModified() {
    return whoModified;
  }

  public void setWhoModified(String whoModified) {
    this.whoModified = whoModified;
  }

  public Date getDateModified() {
    return dateModified;
  }

  public void setDateModified(Date dateModified) {
    this.dateModified = dateModified;
  }

  public String getCustomerNumber() {
    return customerNumber;
  }

  public void setCustomerNumber(String customerNumber) {
    this.customerNumber = customerNumber;
  }

  public String getSalesOrderNumber() {
    return salesOrderNumber;
  }

  public void setSalesOrderNumber(String salesOrderNumber) {
    this.salesOrderNumber = salesOrderNumber;
  }

  public String getSalesOrderLineNumber() {
    return salesOrderLineNumber;
  }

  public void setSalesOrderLineNumber(String salesOrderLineNumber) {
    this.salesOrderLineNumber = salesOrderLineNumber;
  }

  public Date getDueDate() {
    return dueDate;
  }

  public void setDueDate(Date dueDate) {
    this.dueDate = dueDate;
  }

  public Date getRskExtension() {
    return rskExtension;
  }

  public void setRskExtension(Date rskExtension) {
    this.rskExtension = rskExtension;
  }

  public String getScheduleStatus() {
    return scheduleStatus;
  }

  public void setScheduleStatus(String scheduleStatus) {
    this.scheduleStatus = scheduleStatus;
  }

  public String getCategory() {
    return category;
  }

  public void setCategory(String category) {
    this.category = category;
  }

  public String getOwner() {
    return owner;
  }

  public void setOwner(String owner) {
    this.owner = owner;
  }

  public long getProcessingMtsn() {
    return processingMtsn;
  }

  public void setProcessingMtsn(long processingMtsn) {
    this.processingMtsn = processingMtsn;
  }

  public long getProcessingAttachGrp() {
    return processingAttachGrp;
  }

  public void setProcessingAttachGrp(long processingAttachGrp) {
    this.processingAttachGrp = processingAttachGrp;
  }

  public String getIsProcessingTextRevised() {
    return isProcessingTextRevised;
  }

  public void setIsProcessingTextRevised(String isProcessingTextRevised) {
    this.isProcessingTextRevised = isProcessingTextRevised;
  }

  public String getIsProcessingAttachRevised() {
    return isProcessingAttachRevised;
  }

  public void setIsProcessingAttachRevised(String isProcessingAttachRevised) {
    this.isProcessingAttachRevised = isProcessingAttachRevised;
  }

  public Long getRiskMtsn() {
    return riskMtsn;
  }

  public void setRiskMtsn(Long riskMtsn) {
    this.riskMtsn = riskMtsn;
  }

  public long getRiskAttachmentGrp() {
    return riskAttachmentGrp;
  }

  public void setRiskAttachmentGrp(long riskAttachmentGrp) {
    this.riskAttachmentGrp = riskAttachmentGrp;
  }

  public String getRiskAssessmentLevel() {
    return riskAssessmentLevel;
  }

  public void setRiskAssessmentLevel(String riskAssessmentLevel) {
    this.riskAssessmentLevel = riskAssessmentLevel;
  }

  public String getRiskCompleted() {
    return riskCompleted;
  }

  public void setRiskCompleted(String riskCompleted) {
    this.riskCompleted = riskCompleted;
  }

  public String getRiskCompletedBy() {
    return riskCompletedBy;
  }

  public void setRiskCompletedBy(String riskCompletedBy) {
    this.riskCompletedBy = riskCompletedBy;
  }

  public String getIsRiskTextRevised() {
    return isRiskTextRevised;
  }

  public void setIsRiskTextRevised(String isRiskTextRevised) {
    this.isRiskTextRevised = isRiskTextRevised;
  }

  public String getIsRiskAttachmentRevised() {
    return isRiskAttachmentRevised;
  }

  public void setIsRiskAttachmentRevised(String isRiskAttachmentRevised) {
    this.isRiskAttachmentRevised = isRiskAttachmentRevised;
  }

  public Date getDateRiskCompleted() {
    return dateRiskCompleted;
  }

  public void setDateRiskCompleted(Date dateRiskCompleted) {
    this.dateRiskCompleted = dateRiskCompleted;
  }

  public String getTaskPlanComplete() {
    return taskPlanComplete;
  }

  public void setTaskPlanComplete(String taskPlanComplete) {
    this.taskPlanComplete = taskPlanComplete;
  }

  public Long getApprovalMtsn() {
    return approvalMtsn;
  }

  public void setApprovalMtsn(Long approvalMtsn) {
    this.approvalMtsn = approvalMtsn;
  }

  public long getAttachGrpAppr() {
    return attachGrpAppr;
  }

  public void setAttachGrpAppr(long attachGrpAppr) {
    this.attachGrpAppr = attachGrpAppr;
  }

  public String getIsApprovalTextRevised() {
    return isApprovalTextRevised;
  }

  public void setIsApprovalTextRevised(String isApprovalTextRevised) {
    this.isApprovalTextRevised = isApprovalTextRevised;
  }

  public String getIsApprovalAttachmentRevised() {
    return isApprovalAttachmentRevised;
  }

  public void setIsApprovalAttachmentRevised(String isApprovalAttachmentRevised) {
    this.isApprovalAttachmentRevised = isApprovalAttachmentRevised;
  }

  public String getRskDocumentCompleted() {
    return rskDocumentCompleted;
  }

  public void setRskDocumentCompleted(String rskDocumentCompleted) {
    this.rskDocumentCompleted = rskDocumentCompleted;
  }

  public long getClosureMtsn() {
    return closureMtsn;
  }

  public void setClosureMtsn(long closureMtsn) {
    this.closureMtsn = closureMtsn;
  }

  public long getClosureAttachmentGrp() {
    return closureAttachmentGrp;
  }

  public void setClosureAttachmentGrp(long closureAttachmentGrp) {
    this.closureAttachmentGrp = closureAttachmentGrp;
  }

  public String getIsClosureTextRevised() {
    return isClosureTextRevised;
  }

  public void setIsClosureTextRevised(String isClosureTextRevised) {
    this.isClosureTextRevised = isClosureTextRevised;
  }

  public String getIsClosureAttachmentRevised() {
    return isClosureAttachmentRevised;
  }

  public void setIsClosureAttachmentRevised(String isClosureAttachmentRevised) {
    this.isClosureAttachmentRevised = isClosureAttachmentRevised;
  }

  public Date getProcessDateWp() {
    return processDateWp;
  }

  public void setProcessDateWp(Date processDateWp) {
    this.processDateWp = processDateWp;
  }

  public Date getProcessDateAppr() {
    return processDateAppr;
  }

  public void setProcessDateAppr(Date processDateAppr) {
    this.processDateAppr = processDateAppr;
  }

  public Date getProcessDateWcl() {
    return processDateWcl;
  }

  public void setProcessDateWcl(Date processDateWcl) {
    this.processDateWcl = processDateWcl;
  }

  public Date getProcessDateCls() {
    return processDateCls;
  }

  public void setProcessDateCls(Date processDateCls) {
    this.processDateCls = processDateCls;
  }

  public Date getNextEscDate() {
    return nextEscDate;
  }

  public void setNextEscDate(Date nextEscDate) {
    this.nextEscDate = nextEscDate;
  }

  public String getLastEscLoginid() {
    return lastEscLoginid;
  }

  public void setLastEscLoginid(String lastEscLoginid) {
    this.lastEscLoginid = lastEscLoginid;
  }

  public String getBusinessUnit() {
    return businessUnit;
  }

  public void setBusinessUnit(String businessUnit) {
    this.businessUnit = businessUnit;
  }

  public long getRevision() {
    return revision;
  }

  public void setRevision(long revision) {
    this.revision = revision;
  }

  public long getRskRecordHistPk() {
    return rskRecordHistPk;
  }

  public void setRskRecordHistPk(long rskRecordHistPk) {
    this.rskRecordHistPk = rskRecordHistPk;
  }
}
