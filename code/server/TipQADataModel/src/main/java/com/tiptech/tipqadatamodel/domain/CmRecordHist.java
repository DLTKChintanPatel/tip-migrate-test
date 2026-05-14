// LINT_TAG F551535F75C6470F01FD2404C2EF8883A5F7A7E0C7F8CB17EAA2E642CD8EEA28
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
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
@Table(name = "CM_RECORD_HIST")
public class CmRecordHist extends DomainBase {
    @Column(name = "CMSN", nullable = false)
    private long cmsn;
    @Column(name = "CMNUMBER", nullable = false, length = 12)
    private String cmnumber;
    @Column(name = "CM_STATUS", length = 3)
    private String cmStatus;
    @Column(name = "CM_WHO_RESP", length = 10)
    private String cmWhoResp;
    @Column(name = "CM_DEPT_RESP", length = 20)
    private String cmDeptResp;
    @Column(name = "CM_TYPE", length = 4)
    private String cmType;
    @Column(name = "TYPE_REV")
    private Long typeRev;
    @Column(name = "CM_REV", length = 2)
    private String cmRev;
    @Column(name = "CM_SUMMARY", length = 255)
    private String cmSummary;
    @Column(name = "CM_PO", length = 20)
    private String cmPo;
    @Column(name = "CM_LN")
    private Long cmLn;
    @Column(name = "RELEASE_NUM")
    private Long releaseNum;
    @Column(name = "CM_SUP_PN", length = 50)
    private String cmSupPn;
    @Column(name = "CM_SUPPLIER", length = 30)
    private String cmSupplier;
    @Column(name = "SITE_CODE", length = 15)
    private String siteCode;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "CM_DATE_CREAT", length = 7)
    private Date cmDateCreat;
    @Column(name = "MFG_PART_NUMBER", length = 50)
    private String mfgPartNumber;
    @Column(name = "CM_PN", length = 50)
    private String cmPn;
    @Column(name = "CM_PN_REV", length = 20)
    private String cmPnRev;
    @Column(name = "CM_COMMODITY", length = 81)
    private String cmCommodity;
    @Column(name = "CM_MODEL_NUMBER", length = 50)
    private String cmModelNumber;
    @Column(name = "CM_PART_CRITICALITY", length = 15)
    private String cmPartCriticality;
    @Column(name = "CM_MSL_LEVEL", length = 2)
    private String cmMslLevel;
    @Column(name = "PRODUCT_GROUP", length = 16)
    private String productGroup;
    @Column(name = "PRODUCT_SUBGROUP", length = 10)
    private String productSubgroup;
    @Column(name = "ALTERNATE", length = 60)
    private String alternate;
    @Column(name = "CM_CONTRACT", length = 130)
    private String cmContract;
    @Column(name = "CM_PROJECT", length = 50)
    private String cmProject;
    @Column(name = "CM_PRIORITY", length = 30)
    private String cmPriority;
    @Column(name = "CM_PROGRAMCODE", length = 20)
    private String cmProgramcode;
    @Column(name = "CM_DRAW_NUM", length = 30)
    private String cmDrawNum;
    @Column(name = "CM_DRAW_REV", length = 10)
    private String cmDrawRev;
    @Column(name = "PLANNER", length = 12)
    private String planner;
    @Column(name = "CM_BUYER", length = 12)
    private String cmBuyer;
    @Column(name = "CM_INSPECTOR", length = 8)
    private String cmInspector;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 7)
    private Date dateModified;
    @Column(name = "CUSTOMER_NUMBER", length = 30)
    private String customerNumber;
    @Column(name = "SALES_ORDER_NUMBER", length = 20)
    private String salesOrderNumber;
    @Column(name = "SALES_ORDER_LINE_NUMBER", length = 10)
    private String salesOrderLineNumber;
    @Column(name = "PLAN_NUMBER")
    private Long planNumber;
    @Column(name = "PLAN_REVISION")
    private Long planRevision;
    @Column(name = "REF_DOC_MODULE_CODE", length = 3)
    private String refDocModuleCode;
    @Column(name = "REF_DOC_SEQUENCE")
    private Long refDocSequence;
    @Column(name = "REF_DOC_REV", length = 5)
    private String refDocRevision;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "DUE_DATE", length = 7)
    private Date dueDate;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "CM_EXTENSION", length = 7)
    private Date cmExtension;
    @Column(name = "CHANGE_PRIORITY", length = 20)
    private String changePriority;
    @Column(name = "CHANGE_DESC_MTSN", nullable = false)
    private long changeDescMtsn;
    @Column(name = "CHANGE_DESC_ATTACH_GRP", nullable = false)
    private long changeDescAttachGrp;
    @Column(name = "IS_CHANGE_DESC_TEXT_REVISED", nullable = false, length = 1)
    private String isChangeDescTextRevised;
    @Column(name = "IS_CHANGE_DESC_ATTACH_REVISED", nullable = false, length = 1)
    private String isChangeDescAttachRevised;
    @Column(name = "REASON_CHANGE_MTSN", nullable = false)
    private long reasonChangeMtsn;
    @Column(name = "REASON_CHANGE_ATTACH_GRP", nullable = false)
    private long reasonChangeAttachGrp;
    @Column(name = "IS_REAS_CHNG_TEXT_REVISED", nullable = false, length = 1)
    private String isReasonChangeTextRevised;
    @Column(name = "IS_REAS_CHNG_ATTACH_REVISED", nullable = false, length = 1)
    private String isReasonChangeAttachRevised;
    @Column(name = "CHANGE_CLASSIFICATION", length = 20)
    private String changeClassification;
    @Column(name = "CHANGE_DISPOSITION", length = 20)
    private String changeDisposition;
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
    @Column(name = "DM_NUM")
    private Long dmNum;
    @Column(name = "NC_NUM", length = 10)
    private String ncNum;
    @Column(name = "CH_NUM", length = 10)
    private String chNum;
    @Column(name = "CA_NUM", length = 10)
    private String caNum;
    @Column(name = "CM_NUM", length = 12)
    private String cmNum;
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
    @Column(name = "CM_DOCUMENT_COMPLETED", nullable = false, length = 1)
    private String cmDocumentCompleted;
    @Column(name = "CLOSURE_MTSN", nullable = false)
    private long closureMtsn;
    @Column(name = "CLOSURE_ATTACHMENT_GRP", nullable = false)
    private long closureAttachmentGrp;
    @Column(name = "IS_CLOSURE_TEXT_REVISED", nullable = false, length = 1)
    private String isClosureTextRevised;
    @Column(name = "IS_CLOSURE_ATTACHMENT_REVISED", nullable = false, length = 1)
    private String isClosureAttachmentRevised;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "PROCESS_DATE_WP", length = 7)
    private Date processDateWp;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "PROCESS_DATE_APPR", length = 7)
    private Date processDateAppr;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "PROCESS_DATE_WCL", length = 7)
    private Date processDateWcl;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "PROCESS_DATE_CLS", length = 7)
    private Date processDateCls;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "NEXT_ESC_DATE", length = 7)
    private Date nextEscDate;
    @Column(name = "LAST_ESC_LOGINID", length = 8)
    private String lastEscLoginid;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "REVISION", nullable = false)
    private long revision;
    @Column(name = "CM_RECORD_PK", nullable = false)
    private long cmRecordPk;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "CM_RECORD_HIST_PK")
    private long cmRecordHistPk;

    public long getCmsn() {
        return cmsn;
    }

    public void setCmsn(long cmsn) {
        this.cmsn = cmsn;
    }

    public String getCmnumber() {
        return cmnumber;
    }

    public void setCmnumber(String cmnumber) {
        this.cmnumber = cmnumber;
    }

    public String getCmStatus() {
        return cmStatus;
    }

    public void setCmStatus(String cmStatus) {
        this.cmStatus = cmStatus;
    }

    public String getCmWhoResp() {
        return cmWhoResp;
    }

    public void setCmWhoResp(String cmWhoResp) {
        this.cmWhoResp = cmWhoResp;
    }

    public String getCmDeptResp() {
        return cmDeptResp;
    }

    public void setCmDeptResp(String cmDeptResp) {
        this.cmDeptResp = cmDeptResp;
    }

    public String getCmType() {
        return cmType;
    }

    public void setCmType(String cmType) {
        this.cmType = cmType;
    }

    public Long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(Long typeRev) {
        this.typeRev = typeRev;
    }

    public String getCmRev() {
        return cmRev;
    }

    public void setCmRev(String cmRev) {
        this.cmRev = cmRev;
    }

    public String getCmSummary() {
        return cmSummary;
    }

    public void setCmSummary(String cmSummary) {
        this.cmSummary = cmSummary;
    }

    public String getCmPo() {
        return cmPo;
    }

    public void setCmPo(String cmPo) {
        this.cmPo = cmPo;
    }

    public Long getCmLn() {
        return cmLn;
    }

    public void setCmLn(Long cmLn) {
        this.cmLn = cmLn;
    }

    public Long getReleaseNum() {
        return releaseNum;
    }

    public void setReleaseNum(Long releaseNum) {
        this.releaseNum = releaseNum;
    }

    public String getCmSupPn() {
        return cmSupPn;
    }

    public void setCmSupPn(String cmSupPn) {
        this.cmSupPn = cmSupPn;
    }

    public String getCmSupplier() {
        return cmSupplier;
    }

    public void setCmSupplier(String cmSupplier) {
        this.cmSupplier = cmSupplier;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public Date getCmDateCreat() {
        return cmDateCreat;
    }

    public void setCmDateCreat(Date cmDateCreat) {
        this.cmDateCreat = cmDateCreat;
    }

    public String getMfgPartNumber() {
        return mfgPartNumber;
    }

    public void setMfgPartNumber(String mfgPartNumber) {
        this.mfgPartNumber = mfgPartNumber;
    }

    public String getCmPn() {
        return cmPn;
    }

    public void setCmPn(String cmPn) {
        this.cmPn = cmPn;
    }

    public String getCmPnRev() {
        return cmPnRev;
    }

    public void setCmPnRev(String cmPnRev) {
        this.cmPnRev = cmPnRev;
    }

    public String getCmCommodity() {
        return cmCommodity;
    }

    public void setCmCommodity(String cmCommodity) {
        this.cmCommodity = cmCommodity;
    }

    public String getCmModelNumber() {
        return cmModelNumber;
    }

    public void setCmModelNumber(String cmModelNumber) {
        this.cmModelNumber = cmModelNumber;
    }

    public String getCmPartCriticality() {
        return cmPartCriticality;
    }

    public void setCmPartCriticality(String cmPartCriticality) {
        this.cmPartCriticality = cmPartCriticality;
    }

    public String getCmMslLevel() {
        return cmMslLevel;
    }

    public void setCmMslLevel(String cmMslLevel) {
        this.cmMslLevel = cmMslLevel;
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

    public String getCmContract() {
        return cmContract;
    }

    public void setCmContract(String cmContract) {
        this.cmContract = cmContract;
    }

    public String getCmProject() {
        return cmProject;
    }

    public void setCmProject(String cmProject) {
        this.cmProject = cmProject;
    }

    public String getCmPriority() {
        return cmPriority;
    }

    public void setCmPriority(String cmPriority) {
        this.cmPriority = cmPriority;
    }

    public String getCmProgramcode() {
        return cmProgramcode;
    }

    public void setCmProgramcode(String cmProgramcode) {
        this.cmProgramcode = cmProgramcode;
    }

    public String getCmDrawNum() {
        return cmDrawNum;
    }

    public void setCmDrawNum(String cmDrawNum) {
        this.cmDrawNum = cmDrawNum;
    }

    public String getCmDrawRev() {
        return cmDrawRev;
    }

    public void setCmDrawRev(String cmDrawRev) {
        this.cmDrawRev = cmDrawRev;
    }

    public String getPlanner() {
        return planner;
    }

    public void setPlanner(String planner) {
        this.planner = planner;
    }

    public String getCmBuyer() {
        return cmBuyer;
    }

    public void setCmBuyer(String cmBuyer) {
        this.cmBuyer = cmBuyer;
    }

    public String getCmInspector() {
        return cmInspector;
    }

    public void setCmInspector(String cmInspector) {
        this.cmInspector = cmInspector;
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

    public Long getPlanNumber() {
        return planNumber;
    }

    public void setPlanNumber(Long planNumber) {
        this.planNumber = planNumber;
    }

    public Long getPlanRevision() {
        return planRevision;
    }

    public void setPlanRevision(Long planRevision) {
        this.planRevision = planRevision;
    }

    public String getRefDocModuleCode() {
        return refDocModuleCode;
    }

    public void setRefDocModuleCode(String refDocModuleCode) {
        this.refDocModuleCode = refDocModuleCode;
    }

    public Long getRefDocSequence() {
        return refDocSequence;
    }

    public void setRefDocSequence(Long refDocSequence) {
        this.refDocSequence = refDocSequence;
    }

    public String getRefDocRevision() {
        return refDocRevision;
    }

    public void setRefDocRevision(String refDocRevision) {
        this.refDocRevision = refDocRevision;
    }

    public Date getDueDate() {
        return dueDate;
    }

    public void setDueDate(Date dueDate) {
        this.dueDate = dueDate;
    }

    public Date getCmExtension() {
        return cmExtension;
    }

    public void setCmExtension(Date cmExtension) {
        this.cmExtension = cmExtension;
    }

    public String getChangePriority() {
        return changePriority;
    }

    public void setChangePriority(String changePriority) {
        this.changePriority = changePriority;
    }

    public long getChangeDescMtsn() {
        return changeDescMtsn;
    }

    public void setChangeDescMtsn(long changeDescMtsn) {
        this.changeDescMtsn = changeDescMtsn;
    }

    public long getChangeDescAttachGrp() {
        return changeDescAttachGrp;
    }

    public void setChangeDescAttachGrp(long changeDescAttachGrp) {
        this.changeDescAttachGrp = changeDescAttachGrp;
    }

    public String getIsChangeDescTextRevised() {
        return isChangeDescTextRevised;
    }

    public void setIsChangeDescTextRevised(String isChangeDescTextRevised) {
        this.isChangeDescTextRevised = isChangeDescTextRevised;
    }

    public String getIsChangeDescAttachRevised() {
        return isChangeDescAttachRevised;
    }

    public void setIsChangeDescAttachRevised(String isChangeDescAttachRevised) {
        this.isChangeDescAttachRevised = isChangeDescAttachRevised;
    }

    public long getReasonChangeMtsn() {
        return reasonChangeMtsn;
    }

    public void setReasonChangeMtsn(long reasonChangeMtsn) {
        this.reasonChangeMtsn = reasonChangeMtsn;
    }

    public long getReasonChangeAttachGrp() {
        return reasonChangeAttachGrp;
    }

    public void setReasonChangeAttachGrp(long reasonChangeAttachGrp) {
        this.reasonChangeAttachGrp = reasonChangeAttachGrp;
    }

    public String getIsReasonChangeTextRevised() {
        return isReasonChangeTextRevised;
    }

    public void setIsReasonChangeTextRevised(String isReasonChangeTextRevised) {
        this.isReasonChangeTextRevised = isReasonChangeTextRevised;
    }

    public String getIsReasonChangeAttachRevised() {
        return isReasonChangeAttachRevised;
    }

    public void setIsReasonChangeAttachRevised(String isReasonChangeAttachRevised) {
        this.isReasonChangeAttachRevised = isReasonChangeAttachRevised;
    }

    public String getChangeClassification() {
        return changeClassification;
    }

    public void setChangeClassification(String changeClassification) {
        this.changeClassification = changeClassification;
    }

    public String getChangeDisposition() {
        return changeDisposition;
    }

    public void setChangeDisposition(String changeDisposition) {
        this.changeDisposition = changeDisposition;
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

    public Long getDmNum() {
        return dmNum;
    }

    public void setDmNum(Long dmNum) {
        this.dmNum = dmNum;
    }

    public String getNcNum() {
        return ncNum;
    }

    public void setNcNum(String ncNum) {
        this.ncNum = ncNum;
    }

    public String getChNum() {
        return chNum;
    }

    public void setChNum(String chNum) {
        this.chNum = chNum;
    }

    public String getCaNum() {
        return caNum;
    }

    public void setCaNum(String caNum) {
        this.caNum = caNum;
    }

    public String getCmNum() {
        return cmNum;
    }

    public void setCmNum(String cmNum) {
        this.cmNum = cmNum;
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

    public String getCmDocumentCompleted() {
        return cmDocumentCompleted;
    }

    public void setCmDocumentCompleted(String cmDocumentCompleted) {
        this.cmDocumentCompleted = cmDocumentCompleted;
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

    public long getCmRecordPk() {
        return cmRecordPk;
    }

    public void setCmRecordPk(long cmRecordPk) {
        this.cmRecordPk = cmRecordPk;
    }

    public long getCmRecordHistPk() {
        return cmRecordHistPk;
    }

    public void setCmRecordHistPk(long cmRecordHistPk) {
        this.cmRecordHistPk = cmRecordHistPk;
    }
}