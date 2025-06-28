// LINT_TAG FBB455A2703EFB72CB54EAF402026429CC26103EC8AA4DA2347095202147E605

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;


public class ApqRecord extends DomainBase {
    private long apqsn;
    private String apqnumber;
    private String apqStatus;
    private String apqWhoResp;
    private String apqDeptResp;
    private String apqType;
    private Long typeRev;
    private String apqRev;
    private String apqSummary;
    private String apqPo;
    private Long apqLn;
    private Long releaseNum;
    private String apqSupPn;
    private String apqSupplier;
    private String siteCode;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date apqDateCreat;
    private String mfgPartNumber;
    private String apqPn;
    private String apqPnRev;
    private String apqCommodity;
    private String apqModelNumber;
    private String apqPartCriticality;
    private String apqMslLevel;
    private String productGroup;
    private String productSubgroup;
    private String alternate;
    private String apqContract;
    private String apqProject;
    private String apqPriority;
    private String apqProgramcode;
    private String apqDrawNum;
    private String apqDrawRev;
    private String planner;
    private String apqBuyer;
    private String apqInspector;
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    private String customerNumber;
    private String salesOrderNumber;
    private String salesOrderLineNumber;
  @JsonSerialize(using= JsonDateSerializer.class)
  @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date dueDate;
  @JsonSerialize(using= JsonDateSerializer.class)
  @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date apqExtension;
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
  @JsonSerialize(using= UTCDateSerializer.class)
  @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateRiskCompleted;
    private String taskPlanComplete;
    private Long approvalMtsn;
    private long attachGrpAppr;
    private String isApprovalTextRevised;
    private String isApprovalAttachmentRevised;
    private String apqDocumentCompleted;
    private long closureMtsn;
    private long closureAttachmentGrp;
    private String isClosureTextRevised;
    private String isClosureAttachmentRevised;
  @JsonSerialize(using= UTCDateSerializer.class)
  @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date processDateWp;
  @JsonSerialize(using= UTCDateSerializer.class)
  @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date processDateAppr;
  @JsonSerialize(using= UTCDateSerializer.class)
  @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date processDateWcl;
  @JsonSerialize(using= UTCDateSerializer.class)
  @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date processDateCls;
  @JsonSerialize(using= UTCDateSerializer.class)
  @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date nextEscDate;
    private String lastEscLoginid;
    private String businessUnit;
    private long revision;
    private long apqRecordPk;

    //non-db field(s)
    private String customerName;

  public long getApqsn() {
    return apqsn;
  }

  public void setApqsn(long apqsn) {
    this.apqsn = apqsn;
  }

  public String getApqnumber() {
    return apqnumber;
  }

  public void setApqnumber(String apqnumber) {
    this.apqnumber = apqnumber;
  }

  public String getApqStatus() {
    return apqStatus;
  }

  public void setApqStatus(String apqStatus) {
    this.apqStatus = apqStatus;
  }

  public String getApqWhoResp() {
    return apqWhoResp;
  }

  public void setApqWhoResp(String apqWhoResp) {
    this.apqWhoResp = apqWhoResp;
  }

  public String getApqDeptResp() {
    return apqDeptResp;
  }

  public void setApqDeptResp(String apqDeptResp) {
    this.apqDeptResp = apqDeptResp;
  }

  public String getApqType() {
    return apqType;
  }

  public void setApqType(String apqType) {
    this.apqType = apqType;
  }

  public Long getTypeRev() {
    return typeRev;
  }

  public void setTypeRev(Long typeRev) {
    this.typeRev = typeRev;
  }

  public String getApqRev() {
    return apqRev;
  }

  public void setApqRev(String apqRev) {
    this.apqRev = apqRev;
  }

  public String getApqSummary() {
    return apqSummary;
  }

  public void setApqSummary(String apqSummary) {
    this.apqSummary = apqSummary;
  }

  public String getApqPo() {
    return apqPo;
  }

  public void setApqPo(String apqPo) {
    this.apqPo = apqPo;
  }

  public Long getApqLn() {
    return apqLn;
  }

  public void setApqLn(Long apqLn) {
    this.apqLn = apqLn;
  }

  public Long getReleaseNum() {
    return releaseNum;
  }

  public void setReleaseNum(Long releaseNum) {
    this.releaseNum = releaseNum;
  }

  public String getApqSupPn() {
    return apqSupPn;
  }

  public void setApqSupPn(String apqSupPn) {
    this.apqSupPn = apqSupPn;
  }

  public String getApqSupplier() {
    return apqSupplier;
  }

  public void setApqSupplier(String apqSupplier) {
    this.apqSupplier = apqSupplier;
  }

  public String getSiteCode() {
    return siteCode;
  }

  public void setSiteCode(String siteCode) {
    this.siteCode = siteCode;
  }

  public Date getApqDateCreat() {
    return apqDateCreat;
  }

  public void setApqDateCreat(Date apqDateCreat) {
    this.apqDateCreat = apqDateCreat;
  }

  public String getMfgPartNumber() {
    return mfgPartNumber;
  }

  public void setMfgPartNumber(String mfgPartNumber) {
    this.mfgPartNumber = mfgPartNumber;
  }

  public String getApqPn() {
    return apqPn;
  }

  public void setApqPn(String apqPn) {
    this.apqPn = apqPn;
  }

  public String getApqPnRev() {
    return apqPnRev;
  }

  public void setApqPnRev(String apqPnRev) {
    this.apqPnRev = apqPnRev;
  }

  public String getApqCommodity() {
    return apqCommodity;
  }

  public void setApqCommodity(String apqCommodity) {
    this.apqCommodity = apqCommodity;
  }

  public String getApqModelNumber() {
    return apqModelNumber;
  }

  public void setApqModelNumber(String apqModelNumber) {
    this.apqModelNumber = apqModelNumber;
  }

  public String getApqPartCriticality() {
    return apqPartCriticality;
  }

  public void setApqPartCriticality(String apqPartCriticality) {
    this.apqPartCriticality = apqPartCriticality;
  }

  public String getApqMslLevel() {
    return apqMslLevel;
  }

  public void setApqMslLevel(String apqMslLevel) {
    this.apqMslLevel = apqMslLevel;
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

  public String getApqContract() {
    return apqContract;
  }

  public void setApqContract(String apqContract) {
    this.apqContract = apqContract;
  }

  public String getApqProject() {
    return apqProject;
  }

  public void setApqProject(String apqProject) {
    this.apqProject = apqProject;
  }

  public String getApqPriority() {
    return apqPriority;
  }

  public void setApqPriority(String apqPriority) {
    this.apqPriority = apqPriority;
  }

  public String getApqProgramcode() {
    return apqProgramcode;
  }

  public void setApqProgramcode(String apqProgramcode) {
    this.apqProgramcode = apqProgramcode;
  }

  public String getApqDrawNum() {
    return apqDrawNum;
  }

  public void setApqDrawNum(String apqDrawNum) {
    this.apqDrawNum = apqDrawNum;
  }

  public String getApqDrawRev() {
    return apqDrawRev;
  }

  public void setApqDrawRev(String apqDrawRev) {
    this.apqDrawRev = apqDrawRev;
  }

  public String getPlanner() {
    return planner;
  }

  public void setPlanner(String planner) {
    this.planner = planner;
  }

  public String getApqBuyer() {
    return apqBuyer;
  }

  public void setApqBuyer(String apqBuyer) {
    this.apqBuyer = apqBuyer;
  }

  public String getApqInspector() {
    return apqInspector;
  }

  public void setApqInspector(String apqInspector) {
    this.apqInspector = apqInspector;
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

  public Date getApqExtension() {
    return apqExtension;
  }

  public void setApqExtension(Date apqExtension) {
    this.apqExtension = apqExtension;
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

  public String getApqDocumentCompleted() {
    return apqDocumentCompleted;
  }

  public void setApqDocumentCompleted(String apqDocumentCompleted) {
    this.apqDocumentCompleted = apqDocumentCompleted;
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

  public long getApqRecordPk() {
    return apqRecordPk;
  }

  public void setApqRecordPk(long apqRecordPk) {
    this.apqRecordPk = apqRecordPk;
  }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }
}
