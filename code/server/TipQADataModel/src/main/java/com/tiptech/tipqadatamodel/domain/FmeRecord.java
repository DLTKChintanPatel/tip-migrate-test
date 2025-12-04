// LINT_TAG 87A6D5C8CA3ED88A729CCDF5F698EFF06CE6494FD557DF838DAF6DE35947821D

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;


public class FmeRecord extends DomainBase {
    private long fmesn;
    private String fmenumber;
    private String fmeStatus;
    private String fmeWhoResp;
    private String fmeDeptResp;
    private String fmeType;
    private Long typeRev;
    private String fmeStyle;
    private String fmeRev;
    private String fmeSummary;
    private String fmePo;
    private Long fmeLn;
    private Long releaseNum;
    private String fmeSupPn;
    private String fmeSupplier;
    private String siteCode;
   @JsonSerialize(using= UTCDateSerializer.class)
   @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date fmeDateCreat;
    private String mfgPartNumber;
    private String fmePn;
    private String fmePnRev;
    private String fmeCommodity;
    private String fmeModelNumber;
    private String fmePartCriticality;
    private String fmeMslLevel;
    private String productGroup;
    private String productSubgroup;
    private String alternate;
    private String fmeContract;
    private String fmeProject;
    private String fmePriority;
    private String fmeProgramcode;
    private String fmeDrawNum;
    private String fmeDrawRev;
    private String planner;
    private String fmeBuyer;
    private String fmeInspector;
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    private String customerNumber;
    private String salesOrderNumber;
    private String salesOrderLineNumber;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dueDate;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date fmeExtension;
    private String scheduleStatus;
    private String category;
    private String owner;
    private long processingMtsn;
    private long processingAttachGrp;
    private String isProcessingTextRevised;
    private String isProcessingAttachRevised;
//    private Long riskMtsn;
//    private long riskAttachmentGrp;
//    private String riskAssessmentLevel;
//    private String riskCompleted;
//    private String riskCompletedBy;
//    private String isRiskTextRevised;
//    private String isRiskAttachmentRevised;
//  @JsonSerialize(using= JsonDateDetailedSerializer.class)
//  @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
//    private Date dateRiskCompleted;
    private String taskPlanComplete;
    private String taskPlanCompletedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date taskPlanDateCompleted;
    private Long approvalMtsn;
    private long attachGrpAppr;
    private String isApprovalTextRevised;
    private String isApprovalAttachmentRevised;
    private String fmeDocumentCompleted;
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
    private long fmeRecordPk;

    //non-db field(s)
    private String customerName;

  public long getFmesn() {
    return fmesn;
  }

  public void setFmesn(long fmesn) {
    this.fmesn = fmesn;
  }

  public String getFmenumber() {
    return fmenumber;
  }

  public void setFmenumber(String fmenumber) {
    this.fmenumber = fmenumber;
  }

  public String getFmeStatus() {
    return fmeStatus;
  }

  public void setFmeStatus(String fmeStatus) {
    this.fmeStatus = fmeStatus;
  }

  public String getFmeWhoResp() {
    return fmeWhoResp;
  }

  public void setFmeWhoResp(String fmeWhoResp) {
    this.fmeWhoResp = fmeWhoResp;
  }

  public String getFmeDeptResp() {
    return fmeDeptResp;
  }

  public void setFmeDeptResp(String fmeDeptResp) {
    this.fmeDeptResp = fmeDeptResp;
  }

  public String getFmeType() {
    return fmeType;
  }

  public void setFmeType(String fmeType) {
    this.fmeType = fmeType;
  }

  public Long getTypeRev() {
    return typeRev;
  }

  public void setTypeRev(Long typeRev) {
    this.typeRev = typeRev;
  }

  public String getFmeStyle() {
    return fmeStyle;
  }

  public void setFmeStyle(String fmeStyle) {
    this.fmeStyle = fmeStyle;
  }

  public String getFmeRev() {
    return fmeRev;
  }

  public void setFmeRev(String fmeRev) {
    this.fmeRev = fmeRev;
  }

  public String getFmeSummary() {
    return fmeSummary;
  }

  public void setFmeSummary(String fmeSummary) {
    this.fmeSummary = fmeSummary;
  }

  public String getFmePo() {
    return fmePo;
  }

  public void setFmePo(String fmePo) {
    this.fmePo = fmePo;
  }

  public Long getFmeLn() {
    return fmeLn;
  }

  public void setFmeLn(Long fmeLn) {
    this.fmeLn = fmeLn;
  }

  public Long getReleaseNum() {
    return releaseNum;
  }

  public void setReleaseNum(Long releaseNum) {
    this.releaseNum = releaseNum;
  }

  public String getFmeSupPn() {
    return fmeSupPn;
  }

  public void setFmeSupPn(String fmeSupPn) {
    this.fmeSupPn = fmeSupPn;
  }

  public String getFmeSupplier() {
    return fmeSupplier;
  }

  public void setFmeSupplier(String fmeSupplier) {
    this.fmeSupplier = fmeSupplier;
  }

  public String getSiteCode() {
    return siteCode;
  }

  public void setSiteCode(String siteCode) {
    this.siteCode = siteCode;
  }

  public Date getFmeDateCreat() {
    return fmeDateCreat;
  }

  public void setFmeDateCreat(Date fmeDateCreat) {
    this.fmeDateCreat = fmeDateCreat;
  }

  public String getMfgPartNumber() {
    return mfgPartNumber;
  }

  public void setMfgPartNumber(String mfgPartNumber) {
    this.mfgPartNumber = mfgPartNumber;
  }

  public String getFmePn() {
    return fmePn;
  }

  public void setFmePn(String fmePn) {
    this.fmePn = fmePn;
  }

  public String getFmePnRev() {
    return fmePnRev;
  }

  public void setFmePnRev(String fmePnRev) {
    this.fmePnRev = fmePnRev;
  }

  public String getFmeCommodity() {
    return fmeCommodity;
  }

  public void setFmeCommodity(String fmeCommodity) {
    this.fmeCommodity = fmeCommodity;
  }

  public String getFmeModelNumber() {
    return fmeModelNumber;
  }

  public void setFmeModelNumber(String fmeModelNumber) {
    this.fmeModelNumber = fmeModelNumber;
  }

  public String getFmePartCriticality() {
    return fmePartCriticality;
  }

  public void setFmePartCriticality(String fmePartCriticality) {
    this.fmePartCriticality = fmePartCriticality;
  }

  public String getFmeMslLevel() {
    return fmeMslLevel;
  }

  public void setFmeMslLevel(String fmeMslLevel) {
    this.fmeMslLevel = fmeMslLevel;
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

  public String getFmeContract() {
    return fmeContract;
  }

  public void setFmeContract(String fmeContract) {
    this.fmeContract = fmeContract;
  }

  public String getFmeProject() {
    return fmeProject;
  }

  public void setFmeProject(String fmeProject) {
    this.fmeProject = fmeProject;
  }

  public String getFmePriority() {
    return fmePriority;
  }

  public void setFmePriority(String fmePriority) {
    this.fmePriority = fmePriority;
  }

  public String getFmeProgramcode() {
    return fmeProgramcode;
  }

  public void setFmeProgramcode(String fmeProgramcode) {
    this.fmeProgramcode = fmeProgramcode;
  }

  public String getFmeDrawNum() {
    return fmeDrawNum;
  }

  public void setFmeDrawNum(String fmeDrawNum) {
    this.fmeDrawNum = fmeDrawNum;
  }

  public String getFmeDrawRev() {
    return fmeDrawRev;
  }

  public void setFmeDrawRev(String fmeDrawRev) {
    this.fmeDrawRev = fmeDrawRev;
  }

  public String getPlanner() {
    return planner;
  }

  public void setPlanner(String planner) {
    this.planner = planner;
  }

  public String getFmeBuyer() {
    return fmeBuyer;
  }

  public void setFmeBuyer(String fmeBuyer) {
    this.fmeBuyer = fmeBuyer;
  }

  public String getFmeInspector() {
    return fmeInspector;
  }

  public void setFmeInspector(String fmeInspector) {
    this.fmeInspector = fmeInspector;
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

  public Date getFmeExtension() {
    return fmeExtension;
  }

  public void setFmeExtension(Date fmeExtension) {
    this.fmeExtension = fmeExtension;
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

//  public Long getRiskMtsn() {
//    return riskMtsn;
//  }
//
//  public void setRiskMtsn(Long riskMtsn) {
//    this.riskMtsn = riskMtsn;
//  }
//
//  public long getRiskAttachmentGrp() {
//    return riskAttachmentGrp;
//  }
//
//  public void setRiskAttachmentGrp(long riskAttachmentGrp) {
//    this.riskAttachmentGrp = riskAttachmentGrp;
//  }
//
//  public String getRiskAssessmentLevel() {
//    return riskAssessmentLevel;
//  }
//
//  public void setRiskAssessmentLevel(String riskAssessmentLevel) {
//    this.riskAssessmentLevel = riskAssessmentLevel;
//  }
//
//  public String getRiskCompleted() {
//    return riskCompleted;
//  }
//
//  public void setRiskCompleted(String riskCompleted) {
//    this.riskCompleted = riskCompleted;
//  }
//
//  public String getRiskCompletedBy() {
//    return riskCompletedBy;
//  }
//
//  public void setRiskCompletedBy(String riskCompletedBy) {
//    this.riskCompletedBy = riskCompletedBy;
//  }
//
//  public String getIsRiskTextRevised() {
//    return isRiskTextRevised;
//  }
//
//  public void setIsRiskTextRevised(String isRiskTextRevised) {
//    this.isRiskTextRevised = isRiskTextRevised;
//  }
//
//  public String getIsRiskAttachmentRevised() {
//    return isRiskAttachmentRevised;
//  }
//
//  public void setIsRiskAttachmentRevised(String isRiskAttachmentRevised) {
//    this.isRiskAttachmentRevised = isRiskAttachmentRevised;
//  }
//
//  public Date getDateRiskCompleted() {
//    return dateRiskCompleted;
//  }
//
//  public void setDateRiskCompleted(Date dateRiskCompleted) {
//    this.dateRiskCompleted = dateRiskCompleted;
//  }

  public String getTaskPlanComplete() {
    return taskPlanComplete;
  }

  public void setTaskPlanComplete(String taskPlanComplete) {
    this.taskPlanComplete = taskPlanComplete;
  }

  public String getTaskPlanCompletedBy() {
    return taskPlanCompletedBy;
  }

  public void setTaskPlanCompletedBy(String taskPlanCompletedBy) {
    this.taskPlanCompletedBy = taskPlanCompletedBy;
  }

  public Date getTaskPlanDateCompleted() {
    return taskPlanDateCompleted;
  }

  public void setTaskPlanDateCompleted(Date taskPlanDateCompleted) {
    this.taskPlanDateCompleted = taskPlanDateCompleted;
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

  public String getFmeDocumentCompleted() {
    return fmeDocumentCompleted;
  }

  public void setFmeDocumentCompleted(String fmeDocumentCompleted) {
    this.fmeDocumentCompleted = fmeDocumentCompleted;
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

  public long getFmeRecordPk() {
    return fmeRecordPk;
  }

  public void setFmeRecordPk(long fmeRecordPk) {
    this.fmeRecordPk = fmeRecordPk;
  }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }
}
