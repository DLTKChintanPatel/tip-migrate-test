// LINT_TAG A16D08F939B2149E82C68F97F901F45CCEB37B808429140BB4FE809455EAE7DC

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;


@Entity
@Table(name = "RSK_RECORD")
public class RskRecord extends DomainBase {
    @Column(name = "RSKSN", nullable = false)
    private long rsksn;
    @Column(name = "RSKNUMBER", nullable = false, length = 10)
    private String rsknumber;
    @Column(name = "RSK_STATUS", length = 3)
    private String rskStatus;
    @Column(name = "RSK_WHO_RESP", length = 10)
    private String rskWhoResp;
    @Column(name = "RSK_DEPT_RESP", length = 20)
    private String rskDeptResp;
    @Column(name = "RSK_TYPE", length = 2)
    private String rskType;
    @Column(name = "TYPE_REV")
    private Long typeRev;
    @Column(name = "RSK_REV", length = 2)
    private String rskRev;
    @Column(name = "RSK_SUMMARY", length = 255)
    private String rskSummary;
    @Column(name = "RSK_PO", length = 20)
    private String rskPo;
    @Column(name = "RSK_LN")
    private Long rskLn;
    @Column(name = "RELEASE_NUM")
    private Long releaseNum;
    @Column(name = "RSK_SUP_PN", length = 50)
    private String rskSupPn;
    @Column(name = "RSK_SUPPLIER", length = 30)
    private String rskSupplier;
    @Column(name = "SITE_CODE", length = 15)
    private String siteCode;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "RSK_DATE_CREAT", length = 7)
    private Date rskDateCreat;
    @Column(name = "MFG_PART_NUMBER", length = 50)
    private String mfgPartNumber;
    @Column(name = "RSK_PN", length = 50)
    private String rskPn;
    @Column(name = "RSK_PN_REV", length = 20)
    private String rskPnRev;
    @Column(name = "RSK_COMMODITY", length = 81)
    private String rskCommodity;
    @Column(name = "RSK_MODEL_NUMBER", length = 50)
    private String rskModelNumber;
    @Column(name = "RSK_PART_CRITICALITY", length = 15)
    private String rskPartCriticality;
    @Column(name = "RSK_MSL_LEVEL", length = 2)
    private String rskMslLevel;
    @Column(name = "PRODUCT_GROUP", length = 16)
    private String productGroup;
    @Column(name = "PRODUCT_SUBGROUP", length = 10)
    private String productSubgroup;
    @Column(name = "ALTERNATE", length = 60)
    private String alternate;
    @Column(name = "RSK_CONTRACT", length = 130)
    private String rskContract;
    @Column(name = "RSK_PROJECT", length = 50)
    private String rskProject;
    @Column(name = "RSK_PRIORITY", length = 30)
    private String rskPriority;
    @Column(name = "RSK_PROGRAMCODE", length = 20)
    private String rskProgramcode;
    @Column(name = "RSK_DRAW_NUM", length = 30)
    private String rskDrawNum;
    @Column(name = "RSK_DRAW_REV", length = 10)
    private String rskDrawRev;
    @Column(name = "PLANNER", length = 12)
    private String planner;
    @Column(name = "RSK_BUYER", length = 12)
    private String rskBuyer;
    @Column(name = "RSK_INSPECTOR", length = 8)
    private String rskInspector;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 7)
    private Date dateModified;
    @Column(name = "CUSTOMER_NUMBER", length = 30)
    private String customerNumber;
    @Column(name = "SALES_ORDER_NUMBER", length = 20)
    private String salesOrderNumber;
    @Column(name = "SALES_ORDER_LINE_NUMBER", length = 10)
    private String salesOrderLineNumber;
  @JsonSerialize(using= UTCDateSerializer.class)
  @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DUE_DATE", length = 7)
    private Date dueDate;
  @JsonSerialize(using= UTCDateSerializer.class)
  @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "RSK_EXTENSION", length = 7)
    private Date rskExtension;
    @Column(name = "SCHEDULE_STATUS", length = 10)
    private String scheduleStatus;
    @Column(name = "CATEGORY", length = 30)
    private String category;
    @Column(name = "OWNER", length = 8)
    private String owner;
    @Column(name = "PROCESSING_MTSN", nullable = false)
    private long processingMtsn;
    @Column(name = "PROCESSING_ATTACH_GRP", nullable = false)
    private long processingAttachGrp;
    @Column(name = "IS_PROCESSING_TEXT_REVISED", nullable = false, length = 1)
    private String isProcessingTextRevised;
    @Column(name = "IS_PROCESSING_ATTACH_REVISED", nullable = false, length = 1)
    private String isProcessingAttachRevised;
    @Transient
    private Long riskMtsn;
    @Transient
    private long riskAttachmentGrp;
    @Transient
    private String riskAssessmentLevel;
    @Transient
    private String riskCompleted;
    @Transient
    private String riskCompletedBy;
    @Transient
    private String isRiskTextRevised;
    @Transient
    private String isRiskAttachmentRevised;
  @JsonSerialize(using= UTCDateSerializer.class)
  @JsonDeserialize(using= UTCDateDeserializer.class)
    @Transient
    private Date dateRiskCompleted;
    @Column(name = "TASK_PLAN_COMPLETE", nullable = false, length = 1)
    private String taskPlanComplete;
    @Column(name = "APPROVAL_MTSN")
    private Long approvalMtsn;
    @Column(name = "ATTACH_GRP_APPR", nullable = false)
    private long attachGrpAppr;
    @Column(name = "IS_APPROVAL_TEXT_REVISED", nullable = false, length = 1)
    private String isApprovalTextRevised;
    @Column(name = "IS_APPROVAL_ATTACHMENT_REVISED", nullable = false, length = 1)
    private String isApprovalAttachmentRevised;
    @Column(name = "RSK_DOCUMENT_COMPLETED", nullable = false, length = 1)
    private String rskDocumentCompleted;
    @Column(name = "CLOSURE_MTSN", nullable = false)
    private long closureMtsn;
    @Column(name = "CLOSURE_ATTACHMENT_GRP", nullable = false)
    private long closureAttachmentGrp;
    @Column(name = "IS_CLOSURE_TEXT_REVISED", nullable = false, length = 1)
    private String isClosureTextRevised;
    @Column(name = "IS_CLOSURE_ATTACHMENT_REVISED", nullable = false, length = 1)
    private String isClosureAttachmentRevised;
  @JsonSerialize(using= UTCDateSerializer.class)
  @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "PROCESS_DATE_WP", length = 7)
    private Date processDateWp;
  @JsonSerialize(using= UTCDateSerializer.class)
  @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "PROCESS_DATE_APPR", length = 7)
    private Date processDateAppr;
  @JsonSerialize(using= UTCDateSerializer.class)
  @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "PROCESS_DATE_WCL", length = 7)
    private Date processDateWcl;
  @JsonSerialize(using= UTCDateSerializer.class)
  @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "PROCESS_DATE_CLS", length = 7)
    private Date processDateCls;
  @JsonSerialize(using= UTCDateSerializer.class)
  @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "NEXT_ESC_DATE", length = 7)
    private Date nextEscDate;
    @Column(name = "LAST_ESC_LOGINID", length = 8)
    private String lastEscLoginid;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "REVISION", nullable = false)
    private long revision;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "RSK_RECORD_PK")
    private long rskRecordPk;
    
    //Non DB fields
    @Transient
    private String customerName;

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

  public long getRskRecordPk() {
    return rskRecordPk;
  }

  public void setRskRecordPk(long rskRecordPk) {
    this.rskRecordPk = rskRecordPk;
  }

  public String getCustomerName() {
    return customerName;
  }

  public void setCustomerName(String customerName) {
    this.customerName = customerName;
  }
}