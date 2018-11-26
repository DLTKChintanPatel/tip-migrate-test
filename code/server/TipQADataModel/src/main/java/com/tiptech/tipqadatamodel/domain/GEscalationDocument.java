// LINT_TAG EAD8DB8A8CC717C41D6713B2F40DF561A626957009CC6CD26C926AEB08C03514
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

/**
 *
 * @author Ryali
 */
public class GEscalationDocument extends DomainBase {
    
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
    private Date dateCheckedout;
    private String checkedoutBy;
    private Long evalMtsn;
    private long attachGrpEval;
    private Long relMtsn;
    private long attachGrpRel;
    private String whoModified;
    private Date dateModified;
    private String revSupersedesPreRev;
    private Date dateVerified;
    private String verifiedBy;
    private Date docReviewDate;
    private String isVerified;
    private String businessUnit;
    private String filename;
    private Long approvalMtsn;
    private long attachGrpAppr;
    private Date nextEscDate;
    private String lastEscLoginid;
    private String docPath;
    private long dmrsn;
    private String docSuperseded;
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
    private Date dateModifiedSecondary;
    private Date dateCreateSecondary;
    private String filenameSecondary;
    private Date dateFileModifiedPrimary;
    private Date dateFileModifiedSecondary;
    private String statusSecondary;
    private String alwReleaseSecdOnly;
    private String docPathSecondary;
    private long dmrsnSecondary;
    private String alwEditPeriodicReviewC;
    private Date dateCheckedin;
    private String checkedinBy;
    private String statusChkoutinundo;
    private Long releaseNum;
    private String detailTaskPlanReq;
    private String taskPlanReadyToExecute;
    
    public GEscalationDocument () {
    }
    
    public GEscalationDocument ( long dmDocumentPk, long dmsn, long revision, String docRev, long attachGrpEval, long attachGrpRel, String revSupersedesPreRev, String isVerified, String businessUnit, long attachGrpAppr, long dmrsn, String docSuperseded, String isApprovalTextRevised, String isApprovalAttachmentRevised, String parentDocument, String docLinkActive, String allowViewFromPortal, String isFillInTemplate, String statusSecondary, String alwReleaseSecdOnly, long dmrsnSecondary, String alwEditPeriodicReviewC ) {
        this.dmDocumentPk = dmDocumentPk;
        this.dmsn = dmsn;
        this.revision = revision;
        this.docRev = docRev;
        this.attachGrpEval = attachGrpEval;
        this.attachGrpRel = attachGrpRel;
        this.revSupersedesPreRev = revSupersedesPreRev;
        this.isVerified = isVerified;
        this.businessUnit = businessUnit;
        this.attachGrpAppr = attachGrpAppr;
        this.dmrsn = dmrsn;
        this.docSuperseded = docSuperseded;
        this.isApprovalTextRevised = isApprovalTextRevised;
        this.isApprovalAttachmentRevised = isApprovalAttachmentRevised;
        this.parentDocument = parentDocument;
        this.docLinkActive = docLinkActive;
        this.allowViewFromPortal = allowViewFromPortal;
        this.isFillInTemplate = isFillInTemplate;
        this.statusSecondary = statusSecondary;
        this.alwReleaseSecdOnly = alwReleaseSecdOnly;
        this.dmrsnSecondary = dmrsnSecondary;
        this.alwEditPeriodicReviewC = alwEditPeriodicReviewC;
    }
    
    public GEscalationDocument ( long dmDocumentPk, long dmsn, long revision, String docRev, String dmStatus, String whoResp, String docAuthor, String owner, String docTitle, String dmCategory, String deptNumber, String dmTypeCode, Date dateCheckedout, String checkedoutBy, Long evalMtsn, long attachGrpEval, Long relMtsn, long attachGrpRel, String whoModified, Date dateModified, String revSupersedesPreRev, Date dateVerified, String verifiedBy, Date docReviewDate, String isVerified, String businessUnit, String filename, Long approvalMtsn, long attachGrpAppr, Date nextEscDate, String lastEscLoginid, String docPath, long dmrsn, String docSuperseded, Date dateReleased, String factoryCode, String location, String dmReferenceDoc, String documentRevision, String documentIdentifier, String isApprovalTextRevised, String isApprovalAttachmentRevised, String parentDocument, Long docLinkSn, String docLinkFrom, String docLinkActive, Long ncsn, String poNumber, Long poLine, Date dateCreate, String contract, String project, String priorityRating, String allowViewFromPortal, String isFillInTemplate, String productGroup, String productSubgroup, String fracasIdentifier, String programCode, Long escsn, String whoModifiedSecondary, Date dateModifiedSecondary, Date dateCreateSecondary, String filenameSecondary, Date dateFileModifiedPrimary, Date dateFileModifiedSecondary, String statusSecondary, String alwReleaseSecdOnly, String docPathSecondary, long dmrsnSecondary, String alwEditPeriodicReviewC, Date dateCheckedin, String checkedinBy, String statusChkoutinundo ) {
        this.dmDocumentPk = dmDocumentPk;
        this.dmsn = dmsn;
        this.revision = revision;
        this.docRev = docRev;
        this.dmStatus = dmStatus;
        this.whoResp = whoResp;
        this.docAuthor = docAuthor;
        this.owner = owner;
        this.docTitle = docTitle;
        this.dmCategory = dmCategory;
        this.deptNumber = deptNumber;
        this.dmTypeCode = dmTypeCode;
        this.dateCheckedout = dateCheckedout;
        this.checkedoutBy = checkedoutBy;
        this.evalMtsn = evalMtsn;
        this.attachGrpEval = attachGrpEval;
        this.relMtsn = relMtsn;
        this.attachGrpRel = attachGrpRel;
        this.whoModified = whoModified;
        this.dateModified = dateModified;
        this.revSupersedesPreRev = revSupersedesPreRev;
        this.dateVerified = dateVerified;
        this.verifiedBy = verifiedBy;
        this.docReviewDate = docReviewDate;
        this.isVerified = isVerified;
        this.businessUnit = businessUnit;
        this.filename = filename;
        this.approvalMtsn = approvalMtsn;
        this.attachGrpAppr = attachGrpAppr;
        this.nextEscDate = nextEscDate;
        this.lastEscLoginid = lastEscLoginid;
        this.docPath = docPath;
        this.dmrsn = dmrsn;
        this.docSuperseded = docSuperseded;
        this.dateReleased = dateReleased;
        this.factoryCode = factoryCode;
        this.location = location;
        this.dmReferenceDoc = dmReferenceDoc;
        this.documentRevision = documentRevision;
        this.documentIdentifier = documentIdentifier;
        this.isApprovalTextRevised = isApprovalTextRevised;
        this.isApprovalAttachmentRevised = isApprovalAttachmentRevised;
        this.parentDocument = parentDocument;
        this.docLinkSn = docLinkSn;
        this.docLinkFrom = docLinkFrom;
        this.docLinkActive = docLinkActive;
        this.ncsn = ncsn;
        this.poNumber = poNumber;
        this.poLine = poLine;
        this.dateCreate = dateCreate;
        this.contract = contract;
        this.project = project;
        this.priorityRating = priorityRating;
        this.allowViewFromPortal = allowViewFromPortal;
        this.isFillInTemplate = isFillInTemplate;
        this.productGroup = productGroup;
        this.productSubgroup = productSubgroup;
        this.fracasIdentifier = fracasIdentifier;
        this.programCode = programCode;
        this.escsn = escsn;
        this.whoModifiedSecondary = whoModifiedSecondary;
        this.dateModifiedSecondary = dateModifiedSecondary;
        this.dateCreateSecondary = dateCreateSecondary;
        this.filenameSecondary = filenameSecondary;
        this.dateFileModifiedPrimary = dateFileModifiedPrimary;
        this.dateFileModifiedSecondary = dateFileModifiedSecondary;
        this.statusSecondary = statusSecondary;
        this.alwReleaseSecdOnly = alwReleaseSecdOnly;
        this.docPathSecondary = docPathSecondary;
        this.dmrsnSecondary = dmrsnSecondary;
        this.alwEditPeriodicReviewC = alwEditPeriodicReviewC;
        this.dateCheckedin = dateCheckedin;
        this.checkedinBy = checkedinBy;
        this.statusChkoutinundo = statusChkoutinundo;
    }
    
    public long getDmDocumentPk () {
        return this.dmDocumentPk;
    }
    
    public void setDmDocumentPk ( long dmDocumentPk ) {
        this.dmDocumentPk = dmDocumentPk;
    }
    
    public long getDmsn () {
        return this.dmsn;
    }
    
    public void setDmsn ( long dmsn ) {
        this.dmsn = dmsn;
    }
    
    public long getRevision () {
        return this.revision;
    }
    
    public void setRevision ( long revision ) {
        this.revision = revision;
    }
    
    public String getDocRev () {
        return this.docRev;
    }
    
    public void setDocRev ( String docRev ) {
        this.docRev = docRev;
    }
    
    public String getDmStatus () {
        return this.dmStatus;
    }
    
    public void setDmStatus ( String dmStatus ) {
        this.dmStatus = dmStatus;
    }
    
    public String getWhoResp () {
        return this.whoResp;
    }
    
    public void setWhoResp ( String whoResp ) {
        this.whoResp = whoResp;
    }
    
    public String getDocAuthor () {
        return this.docAuthor;
    }
    
    public void setDocAuthor ( String docAuthor ) {
        this.docAuthor = docAuthor;
    }
    
    public String getOwner () {
        return this.owner;
    }
    
    public void setOwner ( String owner ) {
        this.owner = owner;
    }
    
    public String getDocTitle () {
        return this.docTitle;
    }
    
    public void setDocTitle ( String docTitle ) {
        this.docTitle = docTitle;
    }
    
    public String getDmCategory () {
        return this.dmCategory;
    }
    
    public void setDmCategory ( String dmCategory ) {
        this.dmCategory = dmCategory;
    }
    
    public String getDeptNumber () {
        return this.deptNumber;
    }
    
    public void setDeptNumber ( String deptNumber ) {
        this.deptNumber = deptNumber;
    }
    
    public String getDmTypeCode () {
        return this.dmTypeCode;
    }
    
    public void setDmTypeCode ( String dmTypeCode ) {
        this.dmTypeCode = dmTypeCode;
    }
    
    public Date getDateCheckedout () {
        return this.dateCheckedout;
    }
    
    public void setDateCheckedout ( Date dateCheckedout ) {
        this.dateCheckedout = dateCheckedout;
    }
    
    public String getCheckedoutBy () {
        return this.checkedoutBy;
    }
    
    public void setCheckedoutBy ( String checkedoutBy ) {
        this.checkedoutBy = checkedoutBy;
    }
    
    public Long getEvalMtsn () {
        return this.evalMtsn;
    }
    
    public void setEvalMtsn ( Long evalMtsn ) {
        this.evalMtsn = evalMtsn;
    }
    
    public long getAttachGrpEval () {
        return this.attachGrpEval;
    }
    
    public void setAttachGrpEval ( long attachGrpEval ) {
        this.attachGrpEval = attachGrpEval;
    }
    
    public Long getRelMtsn () {
        return this.relMtsn;
    }
    
    public void setRelMtsn ( Long relMtsn ) {
        this.relMtsn = relMtsn;
    }
    
    public long getAttachGrpRel () {
        return this.attachGrpRel;
    }
    
    public void setAttachGrpRel ( long attachGrpRel ) {
        this.attachGrpRel = attachGrpRel;
    }
    
    public String getWhoModified () {
        return this.whoModified;
    }
    
    public void setWhoModified ( String whoModified ) {
        this.whoModified = whoModified;
    }
    
    public Date getDateModified () {
        return this.dateModified;
    }
    
    public void setDateModified ( Date dateModified ) {
        this.dateModified = dateModified;
    }
    
    public String getRevSupersedesPreRev () {
        return this.revSupersedesPreRev;
    }
    
    public void setRevSupersedesPreRev ( String revSupersedesPreRev ) {
        this.revSupersedesPreRev = revSupersedesPreRev;
    }
    
    public Date getDateVerified () {
        return this.dateVerified;
    }
    
    public void setDateVerified ( Date dateVerified ) {
        this.dateVerified = dateVerified;
    }
    
    public String getVerifiedBy () {
        return this.verifiedBy;
    }
    
    public void setVerifiedBy ( String verifiedBy ) {
        this.verifiedBy = verifiedBy;
    }
    
    public Date getDocReviewDate () {
        return this.docReviewDate;
    }
    
    public void setDocReviewDate ( Date docReviewDate ) {
        this.docReviewDate = docReviewDate;
    }
    
    public String getIsVerified () {
        return this.isVerified;
    }
    
    public void setIsVerified ( String isVerified ) {
        this.isVerified = isVerified;
    }
    
    public String getBusinessUnit () {
        return this.businessUnit;
    }
    
    public void setBusinessUnit ( String businessUnit ) {
        this.businessUnit = businessUnit;
    }
    
    public String getFilename () {
        return this.filename;
    }
    
    public void setFilename ( String filename ) {
        this.filename = filename;
    }
    
    public Long getApprovalMtsn () {
        return this.approvalMtsn;
    }
    
    public void setApprovalMtsn ( Long approvalMtsn ) {
        this.approvalMtsn = approvalMtsn;
    }
    
    public long getAttachGrpAppr () {
        return this.attachGrpAppr;
    }
    
    public void setAttachGrpAppr ( long attachGrpAppr ) {
        this.attachGrpAppr = attachGrpAppr;
    }
    
    public Date getNextEscDate () {
        return this.nextEscDate;
    }
    
    public void setNextEscDate ( Date nextEscDate ) {
        this.nextEscDate = nextEscDate;
    }
    
    public String getLastEscLoginid () {
        return this.lastEscLoginid;
    }
    
    public void setLastEscLoginid ( String lastEscLoginid ) {
        this.lastEscLoginid = lastEscLoginid;
    }
    
    public String getDocPath () {
        return this.docPath;
    }
    
    public void setDocPath ( String docPath ) {
        this.docPath = docPath;
    }
    
    public long getDmrsn () {
        return this.dmrsn;
    }
    
    public void setDmrsn ( long dmrsn ) {
        this.dmrsn = dmrsn;
    }
    
    public String getDocSuperseded () {
        return this.docSuperseded;
    }
    
    public void setDocSuperseded ( String docSuperseded ) {
        this.docSuperseded = docSuperseded;
    }
    
    public Date getDateReleased () {
        return this.dateReleased;
    }
    
    public void setDateReleased ( Date dateReleased ) {
        this.dateReleased = dateReleased;
    }
    
    public String getFactoryCode () {
        return this.factoryCode;
    }
    
    public void setFactoryCode ( String factoryCode ) {
        this.factoryCode = factoryCode;
    }
    
    public String getLocation () {
        return this.location;
    }
    
    public void setLocation ( String location ) {
        this.location = location;
    }
    
    public String getDmReferenceDoc () {
        return this.dmReferenceDoc;
    }
    
    public void setDmReferenceDoc ( String dmReferenceDoc ) {
        this.dmReferenceDoc = dmReferenceDoc;
    }
    
    public String getDocumentRevision () {
        return this.documentRevision;
    }
    
    public void setDocumentRevision ( String documentRevision ) {
        this.documentRevision = documentRevision;
    }
    
    public String getDocumentIdentifier () {
        return this.documentIdentifier;
    }
    
    public void setDocumentIdentifier ( String documentIdentifier ) {
        this.documentIdentifier = documentIdentifier;
    }
    
    public String getIsApprovalTextRevised () {
        return this.isApprovalTextRevised;
    }
    
    public void setIsApprovalTextRevised ( String isApprovalTextRevised ) {
        this.isApprovalTextRevised = isApprovalTextRevised;
    }
    
    public String getIsApprovalAttachmentRevised () {
        return this.isApprovalAttachmentRevised;
    }
    
    public void setIsApprovalAttachmentRevised ( String isApprovalAttachmentRevised ) {
        this.isApprovalAttachmentRevised = isApprovalAttachmentRevised;
    }
    
    public String getParentDocument () {
        return this.parentDocument;
    }
    
    public void setParentDocument ( String parentDocument ) {
        this.parentDocument = parentDocument;
    }
    
    public Long getDocLinkSn () {
        return this.docLinkSn;
    }
    
    public void setDocLinkSn ( Long docLinkSn ) {
        this.docLinkSn = docLinkSn;
    }
    
    public String getDocLinkFrom () {
        return this.docLinkFrom;
    }
    
    public void setDocLinkFrom ( String docLinkFrom ) {
        this.docLinkFrom = docLinkFrom;
    }
    
    public String getDocLinkActive () {
        return this.docLinkActive;
    }
    
    public void setDocLinkActive ( String docLinkActive ) {
        this.docLinkActive = docLinkActive;
    }
    
    public Long getNcsn () {
        return this.ncsn;
    }
    
    public void setNcsn ( Long ncsn ) {
        this.ncsn = ncsn;
    }
    
    public String getPoNumber () {
        return this.poNumber;
    }
    
    public void setPoNumber ( String poNumber ) {
        this.poNumber = poNumber;
    }
    
    public Long getPoLine () {
        return this.poLine;
    }
    
    public void setPoLine ( Long poLine ) {
        this.poLine = poLine;
    }
    
    public Date getDateCreate () {
        return this.dateCreate;
    }
    
    public void setDateCreate ( Date dateCreate ) {
        this.dateCreate = dateCreate;
    }
    
    public String getContract () {
        return this.contract;
    }
    
    public void setContract ( String contract ) {
        this.contract = contract;
    }
    
    public String getProject () {
        return this.project;
    }
    
    public void setProject ( String project ) {
        this.project = project;
    }
    
    public String getPriorityRating () {
        return this.priorityRating;
    }
    
    public void setPriorityRating ( String priorityRating ) {
        this.priorityRating = priorityRating;
    }
    
    public String getAllowViewFromPortal () {
        return this.allowViewFromPortal;
    }
    
    public void setAllowViewFromPortal ( String allowViewFromPortal ) {
        this.allowViewFromPortal = allowViewFromPortal;
    }
    
    public String getIsFillInTemplate () {
        return this.isFillInTemplate;
    }
    
    public void setIsFillInTemplate ( String isFillInTemplate ) {
        this.isFillInTemplate = isFillInTemplate;
    }
    
    public String getProductGroup () {
        return this.productGroup;
    }
    
    public void setProductGroup ( String productGroup ) {
        this.productGroup = productGroup;
    }
    
    public String getProductSubgroup () {
        return this.productSubgroup;
    }
    
    public void setProductSubgroup ( String productSubgroup ) {
        this.productSubgroup = productSubgroup;
    }
    
    public String getFracasIdentifier () {
        return this.fracasIdentifier;
    }
    
    public void setFracasIdentifier ( String fracasIdentifier ) {
        this.fracasIdentifier = fracasIdentifier;
    }
    
    public String getProgramCode () {
        return this.programCode;
    }
    
    public void setProgramCode ( String programCode ) {
        this.programCode = programCode;
    }
    
    public Long getEscsn () {
        return this.escsn;
    }
    
    public void setEscsn ( Long escsn ) {
        this.escsn = escsn;
    }
    
    public String getWhoModifiedSecondary () {
        return this.whoModifiedSecondary;
    }
    
    public void setWhoModifiedSecondary ( String whoModifiedSecondary ) {
        this.whoModifiedSecondary = whoModifiedSecondary;
    }
    
    public Date getDateModifiedSecondary () {
        return this.dateModifiedSecondary;
    }
    
    public void setDateModifiedSecondary ( Date dateModifiedSecondary ) {
        this.dateModifiedSecondary = dateModifiedSecondary;
    }
    
    public Date getDateCreateSecondary () {
        return this.dateCreateSecondary;
    }
    
    public void setDateCreateSecondary ( Date dateCreateSecondary ) {
        this.dateCreateSecondary = dateCreateSecondary;
    }
    
    public String getFilenameSecondary () {
        return this.filenameSecondary;
    }
    
    public void setFilenameSecondary ( String filenameSecondary ) {
        this.filenameSecondary = filenameSecondary;
    }
    
    public Date getDateFileModifiedPrimary () {
        return this.dateFileModifiedPrimary;
    }
    
    public void setDateFileModifiedPrimary ( Date dateFileModifiedPrimary ) {
        this.dateFileModifiedPrimary = dateFileModifiedPrimary;
    }
    
    public Date getDateFileModifiedSecondary () {
        return this.dateFileModifiedSecondary;
    }
    
    public void setDateFileModifiedSecondary ( Date dateFileModifiedSecondary ) {
        this.dateFileModifiedSecondary = dateFileModifiedSecondary;
    }
    
    public String getStatusSecondary () {
        return this.statusSecondary;
    }
    
    public void setStatusSecondary ( String statusSecondary ) {
        this.statusSecondary = statusSecondary;
    }
    
    public String getAlwReleaseSecdOnly () {
        return this.alwReleaseSecdOnly;
    }
    
    public void setAlwReleaseSecdOnly ( String alwReleaseSecdOnly ) {
        this.alwReleaseSecdOnly = alwReleaseSecdOnly;
    }
    
    public String getDocPathSecondary () {
        return this.docPathSecondary;
    }
    
    public void setDocPathSecondary ( String docPathSecondary ) {
        this.docPathSecondary = docPathSecondary;
    }
    
    public long getDmrsnSecondary () {
        return this.dmrsnSecondary;
    }
    
    public void setDmrsnSecondary ( long dmrsnSecondary ) {
        this.dmrsnSecondary = dmrsnSecondary;
    }
    
    public String getAlwEditPeriodicReviewC () {
        return this.alwEditPeriodicReviewC;
    }
    
    public void setAlwEditPeriodicReviewC ( String alwEditPeriodicReviewC ) {
        this.alwEditPeriodicReviewC = alwEditPeriodicReviewC;
    }
    
    public Date getDateCheckedin () {
        return this.dateCheckedin;
    }
    
    public void setDateCheckedin ( Date dateCheckedin ) {
        this.dateCheckedin = dateCheckedin;
    }
    
    public String getCheckedinBy () {
        return this.checkedinBy;
    }
    
    public void setCheckedinBy ( String checkedinBy ) {
        this.checkedinBy = checkedinBy;
    }
    
    public String getStatusChkoutinundo () {
        return this.statusChkoutinundo;
    }
    
    public void setStatusChkoutinundo ( String statusChkoutinundo ) {
        this.statusChkoutinundo = statusChkoutinundo;
    }
    
    public Long getReleaseNum () {
        return releaseNum;
    }
    
    public void setReleaseNum ( Long releaseNum ) {
        this.releaseNum = releaseNum;
    }
    
    public String getDetailTaskPlanReq () {
        return detailTaskPlanReq;
    }
    
    public void setDetailTaskPlanReq ( String detailTaskPlanReq ) {
        this.detailTaskPlanReq = detailTaskPlanReq;
    }
    
    public String getTaskPlanReadyToExecute () {
        return taskPlanReadyToExecute;
    }
    
    public void setTaskPlanReadyToExecute ( String taskPlanReadyToExecute ) {
        this.taskPlanReadyToExecute = taskPlanReadyToExecute;
    }
    
    public void setDefaults () {
        
        this.setParentDocument( "F" );
        this.setAlwEditPeriodicReviewC( "F" );
        this.setDmrsnSecondary( 0L );
        this.setAlwReleaseSecdOnly( "F" );
        this.setStatusSecondary( "F" );
        this.setIsFillInTemplate( "F" );
        this.setAllowViewFromPortal( "F" );
        this.setDocLinkActive( "F" );
        this.setIsApprovalTextRevised( "F" );
        this.setIsApprovalAttachmentRevised( "F" );
        this.setDocSuperseded( "F" );
        this.setAttachGrpAppr( 0L );
        this.setIsVerified( "F" );
        this.setRevSupersedesPreRev( "F" );
        this.setAttachGrpEval( 0L );
        this.setAttachGrpRel( 0L );
        this.setDetailTaskPlanReq( "F" );
        this.setTaskPlanReadyToExecute( "F" );
    }
    
}
