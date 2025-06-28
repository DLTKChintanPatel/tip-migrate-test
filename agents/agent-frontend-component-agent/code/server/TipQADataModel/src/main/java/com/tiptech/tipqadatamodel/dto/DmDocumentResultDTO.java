// LINT_TAG FCAD6AB6DF08B4B9E01F4C0F26A19D83CD92E7E63C1CBBE39D7D6FD5794AF413
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;
import java.util.List;

/**
 *
 * @author jmc
 */
public class DmDocumentResultDTO {

    private long dmDocumentPk;
    private long dmsn;
    private long revision;
    private String docRev;
    private String dmStatus;
    private String whoResp;
    private String docAuthor;
    private String owner;
    private String docTitle;
    private String dmCategory;
    private String deptNumber;
    private String dmTypeCode;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateCheckedout;
    private String checkedoutBy;
    private Long evalMtsn;
    private long attachGrpEval;
    private Long relMtsn;
    private long attachGrpRel;
    private String whoModified;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateModified;
    private String revSupersedesPreRev;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateVerified;
    private String verifiedBy;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date docReviewDate;
    private String isVerified;
    private String businessUnit;
    private String filename;
    private Long approvalMtsn;
    private long attachGrpAppr;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date nextEscDate;
    private String lastEscLoginid;
    private String docPath;
    private long dmrsn;
    private String docSuperseded;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateReleased;
    private String factoryCode;
    private String location;
    private String dmReferenceDoc;
    private String documentRevision;
    private String documentIdentifier;
    private String isApprovalTextRevised;
    private String isApprovalAttachmentRevised;
    private String parentDocument;
    private Long docLinkSn;
    private String docLinkFrom;
    private String docLinkActive;
    private Long ncsn;
    private String poNumber;
    private Long poLine;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateCreate;
    private String contract;
    private String project;
    private String priorityRating;
    private String allowViewFromPortal;
    private String isFillInTemplate;
    private String productGroup;
    private String productSubgroup;
    private String fracasIdentifier;
    private String programCode;
    private Long escsn;
    private String whoModifiedSecondary;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateModifiedSecondary;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateCreateSecondary;
    private String filenameSecondary;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateFileModifiedPrimary;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateFileModifiedSecondary;
    private String statusSecondary;
    private String alwReleaseSecdOnly;
    private String docPathSecondary;
    private long dmrsnSecondary;
    private String alwEditPeriodicReviewC;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateCheckedin;
    private String checkedinBy;
    private String statusChkoutinundo;
    private Long releaseNum;
    private String detailTaskPlanReq;
    private String taskPlanReadyToExecute;
    // from DM_CHILD_DOCS table entries, if any
    private String ownedByParent;
    private Long parentDmsn;
    private String parentDocRev;
    // from DM_RELEASED
    private String documentStoredAs;
    // latest DM Document status
    private String latestDmStatus;

    private String checkedoutDocPath;
    
    private String message;
    private Boolean success;
    private boolean viewOnly;
    private String alwViewExpReviewDateDoc;
    private String alwViewSupersededDoc;
    private String alwViewObsDoc;
    private String typeRestricted;
    private String docRevIndex;
    private String associatedSupplier;
    private Long cmRecordPk;
    
    private List<CustomDataDTO> additionalFields;

    //item master related data
    private String partNumber;
    private String countryCode;
    private String proprietary;
    private String projectDesc;
    
    
    public DmDocumentResultDTO() {
    }

    public long getDmDocumentPk() {
        return dmDocumentPk;
    }

    public void setDmDocumentPk(long dmDocumentPk) {
        this.dmDocumentPk = dmDocumentPk;
    }

    public long getDmsn() {
        return dmsn;
    }

    public void setDmsn(long dmsn) {
        this.dmsn = dmsn;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getDocRev() {
        return docRev;
    }

    public void setDocRev(String docRev) {
        this.docRev = docRev;
    }

    public String getDmStatus() {
        return dmStatus;
    }

    public void setDmStatus(String dmStatus) {
        this.dmStatus = dmStatus;
    }

    public String getWhoResp() {
        return whoResp;
    }

    public void setWhoResp(String whoResp) {
        this.whoResp = whoResp;
    }

    public String getDocAuthor() {
        return docAuthor;
    }

    public void setDocAuthor(String docAuthor) {
        this.docAuthor = docAuthor;
    }

    public String getOwner() {
        return owner;
    }

    public void setOwner(String owner) {
        this.owner = owner;
    }

    public String getDocTitle() {
        return docTitle;
    }

    public void setDocTitle(String docTitle) {
        this.docTitle = docTitle;
    }

    public String getDmCategory() {
        return dmCategory;
    }

    public void setDmCategory(String dmCategory) {
        this.dmCategory = dmCategory;
    }

    public String getDeptNumber() {
        return deptNumber;
    }

    public void setDeptNumber(String deptNumber) {
        this.deptNumber = deptNumber;
    }

    public String getDmTypeCode() {
        return dmTypeCode;
    }

    public void setDmTypeCode(String dmTypeCode) {
        this.dmTypeCode = dmTypeCode;
    }

    public Date getDateCheckedout() {
        return dateCheckedout;
    }

    public void setDateCheckedout(Date dateCheckedout) {
        this.dateCheckedout = dateCheckedout;
    }

    public String getCheckedoutBy() {
        return checkedoutBy;
    }

    public void setCheckedoutBy(String checkedoutBy) {
        this.checkedoutBy = checkedoutBy;
    }

    public Long getEvalMtsn() {
        return evalMtsn;
    }

    public void setEvalMtsn(Long evalMtsn) {
        this.evalMtsn = evalMtsn;
    }

    public long getAttachGrpEval() {
        return attachGrpEval;
    }

    public void setAttachGrpEval(long attachGrpEval) {
        this.attachGrpEval = attachGrpEval;
    }

    public Long getRelMtsn() {
        return relMtsn;
    }

    public void setRelMtsn(Long relMtsn) {
        this.relMtsn = relMtsn;
    }

    public long getAttachGrpRel() {
        return attachGrpRel;
    }

    public void setAttachGrpRel(long attachGrpRel) {
        this.attachGrpRel = attachGrpRel;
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

    public String getRevSupersedesPreRev() {
        return revSupersedesPreRev;
    }

    public void setRevSupersedesPreRev(String revSupersedesPreRev) {
        this.revSupersedesPreRev = revSupersedesPreRev;
    }

    public Date getDateVerified() {
        return dateVerified;
    }

    public void setDateVerified(Date dateVerified) {
        this.dateVerified = dateVerified;
    }

    public String getVerifiedBy() {
        return verifiedBy;
    }

    public void setVerifiedBy(String verifiedBy) {
        this.verifiedBy = verifiedBy;
    }

    public Date getDocReviewDate() {
        return docReviewDate;
    }

    public void setDocReviewDate(Date docReviewDate) {
        this.docReviewDate = docReviewDate;
    }

    public String getIsVerified() {
        return isVerified;
    }

    public void setIsVerified(String isVerified) {
        this.isVerified = isVerified;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getFilename() {
        return filename;
    }

    public void setFilename(String filename) {
        this.filename = filename;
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

    public String getDocPath() {
        return docPath;
    }

    public void setDocPath(String docPath) {
        this.docPath = docPath;
    }

    public long getDmrsn() {
        return dmrsn;
    }

    public void setDmrsn(long dmrsn) {
        this.dmrsn = dmrsn;
    }

    public String getDocSuperseded() {
        return docSuperseded;
    }

    public void setDocSuperseded(String docSuperseded) {
        this.docSuperseded = docSuperseded;
    }

    public Date getDateReleased() {
        return dateReleased;
    }

    public void setDateReleased(Date dateReleased) {
        this.dateReleased = dateReleased;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getDmReferenceDoc() {
        return dmReferenceDoc;
    }

    public void setDmReferenceDoc(String dmReferenceDoc) {
        this.dmReferenceDoc = dmReferenceDoc;
    }

    public String getDocumentRevision() {
        return documentRevision;
    }

    public void setDocumentRevision(String documentRevision) {
        this.documentRevision = documentRevision;
    }

    public String getDocumentIdentifier() {
        return documentIdentifier;
    }

    public void setDocumentIdentifier(String documentIdentifier) {
        this.documentIdentifier = documentIdentifier;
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

    public String getParentDocument() {
        return parentDocument;
    }

    public void setParentDocument(String parentDocument) {
        this.parentDocument = parentDocument;
    }

    public Long getDocLinkSn() {
        return docLinkSn;
    }

    public void setDocLinkSn(Long docLinkSn) {
        this.docLinkSn = docLinkSn;
    }

    public String getDocLinkFrom() {
        return docLinkFrom;
    }

    public void setDocLinkFrom(String docLinkFrom) {
        this.docLinkFrom = docLinkFrom;
    }

    public String getDocLinkActive() {
        return docLinkActive;
    }

    public void setDocLinkActive(String docLinkActive) {
        this.docLinkActive = docLinkActive;
    }

    public Long getNcsn() {
        return ncsn;
    }

    public void setNcsn(Long ncsn) {
        this.ncsn = ncsn;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public Long getPoLine() {
        return poLine;
    }

    public void setPoLine(Long poLine) {
        this.poLine = poLine;
    }

    public Date getDateCreate() {
        return dateCreate;
    }

    public void setDateCreate(Date dateCreate) {
        this.dateCreate = dateCreate;
    }

    public String getContract() {
        return contract;
    }

    public void setContract(String contract) {
        this.contract = contract;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getPriorityRating() {
        return priorityRating;
    }

    public void setPriorityRating(String priorityRating) {
        this.priorityRating = priorityRating;
    }

    public String getAllowViewFromPortal() {
        return allowViewFromPortal;
    }

    public void setAllowViewFromPortal(String allowViewFromPortal) {
        this.allowViewFromPortal = allowViewFromPortal;
    }

    public String getIsFillInTemplate() {
        return isFillInTemplate;
    }

    public void setIsFillInTemplate(String isFillInTemplate) {
        this.isFillInTemplate = isFillInTemplate;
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

    public String getFracasIdentifier() {
        return fracasIdentifier;
    }

    public void setFracasIdentifier(String fracasIdentifier) {
        this.fracasIdentifier = fracasIdentifier;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public Long getEscsn() {
        return escsn;
    }

    public void setEscsn(Long escsn) {
        this.escsn = escsn;
    }

    public String getWhoModifiedSecondary() {
        return whoModifiedSecondary;
    }

    public void setWhoModifiedSecondary(String whoModifiedSecondary) {
        this.whoModifiedSecondary = whoModifiedSecondary;
    }

    public Date getDateModifiedSecondary() {
        return dateModifiedSecondary;
    }

    public void setDateModifiedSecondary(Date dateModifiedSecondary) {
        this.dateModifiedSecondary = dateModifiedSecondary;
    }

    public Date getDateCreateSecondary() {
        return dateCreateSecondary;
    }

    public void setDateCreateSecondary(Date dateCreateSecondary) {
        this.dateCreateSecondary = dateCreateSecondary;
    }

    public String getFilenameSecondary() {
        return filenameSecondary;
    }

    public void setFilenameSecondary(String filenameSecondary) {
        this.filenameSecondary = filenameSecondary;
    }

    public Date getDateFileModifiedPrimary() {
        return dateFileModifiedPrimary;
    }

    public void setDateFileModifiedPrimary(Date dateFileModifiedPrimary) {
        this.dateFileModifiedPrimary = dateFileModifiedPrimary;
    }

    public Date getDateFileModifiedSecondary() {
        return dateFileModifiedSecondary;
    }

    public void setDateFileModifiedSecondary(Date dateFileModifiedSecondary) {
        this.dateFileModifiedSecondary = dateFileModifiedSecondary;
    }

    public String getStatusSecondary() {
        return statusSecondary;
    }

    public void setStatusSecondary(String statusSecondary) {
        this.statusSecondary = statusSecondary;
    }

    public String getAlwReleaseSecdOnly() {
        return alwReleaseSecdOnly;
    }

    public void setAlwReleaseSecdOnly(String alwReleaseSecdOnly) {
        this.alwReleaseSecdOnly = alwReleaseSecdOnly;
    }

    public String getDocPathSecondary() {
        return docPathSecondary;
    }

    public void setDocPathSecondary(String docPathSecondary) {
        this.docPathSecondary = docPathSecondary;
    }

    public long getDmrsnSecondary() {
        return dmrsnSecondary;
    }

    public void setDmrsnSecondary(long dmrsnSecondary) {
        this.dmrsnSecondary = dmrsnSecondary;
    }

    public String getAlwEditPeriodicReviewC() {
        return alwEditPeriodicReviewC;
    }

    public void setAlwEditPeriodicReviewC(String alwEditPeriodicReviewC) {
        this.alwEditPeriodicReviewC = alwEditPeriodicReviewC;
    }

    public Date getDateCheckedin() {
        return dateCheckedin;
    }

    public void setDateCheckedin(Date dateCheckedin) {
        this.dateCheckedin = dateCheckedin;
    }

    public String getCheckedinBy() {
        return checkedinBy;
    }

    public void setCheckedinBy(String checkedinBy) {
        this.checkedinBy = checkedinBy;
    }

    public String getStatusChkoutinundo() {
        return statusChkoutinundo;
    }

    public void setStatusChkoutinundo(String statusChkoutinundo) {
        this.statusChkoutinundo = statusChkoutinundo;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public Boolean getSuccess() {
        return success;
    }

    public void setSuccess(Boolean success) {
        this.success = success;
    }

    public String getAlwViewExpReviewDateDoc() {
        return alwViewExpReviewDateDoc;
    }

    public void setAlwViewExpReviewDateDoc(String alwViewExpReviewDateDoc) {
        this.alwViewExpReviewDateDoc = alwViewExpReviewDateDoc;
    }

    public String getAlwViewSupersededDoc() {
        return alwViewSupersededDoc;
    }

    public void setAlwViewSupersededDoc(String alwViewSupersededDoc) {
        this.alwViewSupersededDoc = alwViewSupersededDoc;
    }

    public String getAlwViewObsDoc() {
        return alwViewObsDoc;
    }

    public void setAlwViewObsDoc(String alwViewObsDoc) {
        this.alwViewObsDoc = alwViewObsDoc;
    }

    public String getTypeRestricted() {
        return typeRestricted;
    }

    public void setTypeRestricted(String typeRestricted) {
        this.typeRestricted = typeRestricted;
    }

    public String getDocRevIndex() {
        return docRevIndex;
    }

    public void setDocRevIndex(String docRevIndex) {
        this.docRevIndex = docRevIndex;
    }

    public String getDocumentStoredAs() {
        return documentStoredAs;
    }

    public void setDocumentStoredAs(String documentStoredAs) {
        this.documentStoredAs = documentStoredAs;
    }

    public Long getReleaseNum() {
        return releaseNum;
    }

    public void setReleaseNum(Long releaseNum) {
        this.releaseNum = releaseNum;
    }

    public String getDetailTaskPlanReq() {
        return detailTaskPlanReq;
    }

    public void setDetailTaskPlanReq(String detailTaskPlanReq) {
        this.detailTaskPlanReq = detailTaskPlanReq;
    }

    public String getTaskPlanReadyToExecute() {
        return taskPlanReadyToExecute;
    }

    public void setTaskPlanReadyToExecute(String taskPlanReadyToExecute) {
        this.taskPlanReadyToExecute = taskPlanReadyToExecute;
    }

    public String getOwnedByParent() {
        return ownedByParent;
    }

    public void setOwnedByParent(String ownedByParent) {
        this.ownedByParent = ownedByParent;
    }

    public Long getParentDmsn() {
        return parentDmsn;
    }

    public void setParentDmsn(Long parentDmsn) {
        this.parentDmsn = parentDmsn;
    }

    public String getParentDocRev() {
        return parentDocRev;
    }

    public void setParentDocRev(String parentDocRev) {
        this.parentDocRev = parentDocRev;
    }

    public boolean isViewOnly() {
        return viewOnly;
    }

    public void setViewOnly(boolean viewOnly) {
        this.viewOnly = viewOnly;
    }

    public List<CustomDataDTO> getAdditionalFields() {
        return additionalFields;
    }

    public void setAdditionalFields(List<CustomDataDTO> additionalFields) {
        this.additionalFields = additionalFields;
    }

    public String getLatestDmStatus() {
        return latestDmStatus;
    }

    public void setLatestDmStatus(String latestDmStatus) {
        this.latestDmStatus = latestDmStatus;
    }

    public String getCheckedoutDocPath() {
        return checkedoutDocPath;
    }

    public void setCheckedoutDocPath(String checkedoutDocPath) {
        this.checkedoutDocPath = checkedoutDocPath;
    }

    public String getAssociatedSupplier() {
        return associatedSupplier;
    }

    public void setAssociatedSupplier(String associatedSupplier) {
        this.associatedSupplier = associatedSupplier;
    }

    public Long getCmRecordPk() {
        return cmRecordPk;
    }

    public void setCmRecordPk(Long cmRecordPk) {
        this.cmRecordPk = cmRecordPk;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getCountryCode() {
        return countryCode;
    }

    public void setCountryCode(String countryCode) {
        this.countryCode = countryCode;
    }

    public String getProprietary() {
        return proprietary;
    }

    public void setProprietary(String proprietary) {
        this.proprietary = proprietary;
    }

    public String getProjectDesc() {
        return projectDesc;
    }

    public void setProjectDesc(String projectDesc) {
        this.projectDesc = projectDesc;
    }
}
