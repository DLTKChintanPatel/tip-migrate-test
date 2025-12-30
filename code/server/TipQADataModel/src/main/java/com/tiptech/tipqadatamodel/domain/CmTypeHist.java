// LINT_TAG 57B4E2CC6FCC02C5AA6CCB95616048BE595072393F7D886D8583973A8E5C914D
package com.tiptech.tipqadatamodel.domain;


import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class CmTypeHist extends DomainBase {
    private long cmTypeHistPk;
    private long cmTypePk;
    private long typeRev;
    private Long typeOrder;
    private Long defaultDateDue;
    private String type;
    private String typeDesc;
    private String cmStyle;
    private String autoAssignAuthorWcl;
    private String autoAssignAuthorWa;
    private String activateParallelEmails;
    private String restrictTaskCompletion;
    private String editTaskPlanDateComplete;
    private String loginApprWpAssignee;
    private String loginApprWpCcEmail;
    private String loginApprWpPriInterCont;
    private String loginApprWclAssignee;
    private String loginApprWclCcEmail;
    private String loginApprWclPriInterCont;
    private String businessUnit;
    private String whoModified;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateModified;

    private Long escNotifyNew;
    private Long escOverdueNew;
    private Long escNotifyWp;
    private Long escOverdueWp;
    private Long escNotifyWa;
    private Long escOverdueWa;
    private Long escNotifyWcl;
    private Long escOverdueWcl;
    private String notifiTempltWarnUser;
    private String notifiTempltEscalation;
    private String reqTaskActionDueDate;
    private String sendTaskEmailAssigned;
    private String sendTaskEmailApproved;
    private String sendTaskEmailPrior;
    private String useEmailForCm;
    private String notifiTempltTaskCompleted;
    private String notiTempltAssigned;
    private String notifiTempltReassigned;
    private String sendEmailReassigned;
    private String requireCommentOnDateExtended;

    //comments
    private Long commentsMtsn;
    private long attachmentGrp;

    // UI Configuration - Identification
    private String forceCmSummary;
    private String snValidate;
    private String pnValidate;
    private String contractValidate;
    private String projectValidate;
    private String poNumberValidate;
    private String programValidate;
    private String customerNumberValidate;

    // Integration
    private String reqlinkedCaClsBefCompCm;
    private String transferTextGenCA;
    private String useCmTypeToCaTypeRel;
    private String usingCaTrace;
    // Validation
    private String reqCategoryCode;
    private String reqChangeClassification;
    private String reqChangeDesc;
    private String reqChangeEffectivity;
    private String reqChangePriority;
    private String reqReasonForChange;
    // Void / Revision / Reassingment
    private String alwVdFromNew;
    private String alwVdFromWp;
    private String alwVdFromWa;
    private String alwVdFromWcl;
    private String alwVdFromCls;
    private String restrictCls;
    private String alwRvrsFromCls;
    private String rvrsCmntPrmpt;
    private String forceReverseComment;
    private String reasCmntPrmpt;
    private String forceReassignComment;
    private String resetEscIfReassign;
    private String limitReassignToAuthor;

    // missing not nullable fields in DB
    private String lockSupplierFld;
    private String lockPnFld;
    private String lockContractFld;
    private String lockProjectFld;
    private String lockPoFld;
    private String lockPlannerFld;
    private String lockProgramFld;
    private String lockCustomerNumber;
    private String lockPoLineFld;
    private String lockSiteCode;
    private String lockBuyerFld;
    private String ownerValidate;
    private String forceChangeDisposition;
    private String flowOverSupplier;
    private String flowOverPartNumber;
    private String flowOverContract;
    private String flowOverProject;
    private String flowOverPoNumber;
    private String flowOverProductGroup;
    private String flowOverProgramCode;
    private String flowOverPlanner;
    private String flowOverCustomer;
    private String flowOverProductSubGroup;
    private String flowOverManufacturerPartNumber;
    private String flowOverPartCriticality;
    private String flowOverSalesOrderNumber;
    private String flowOverSalesOrderLineNumber;
    private String flowOverSiteCode;
    private String flowOverBuyer;
    private String flowOverPriority;
    private String flowOverReleaseNumber;
    private String flowOverPartRevision;
    private String flowOverCommodityCode;
    private String flowOverSummary;
    private String flowOverEndUsePartModelNumber;
    private String flowOverPartDescription;
    private String flowOverPoLineNumber;
    private String flowOverChangeDescription;


    private String validateAssignedToDueDateWp;
    private String customerNameValidate;
    private String lockCustomerName;

    public CmTypeHist() {
    }

    public long getCmTypeHistPk() {
        return cmTypeHistPk;
    }

    public void setCmTypeHistPk(long cmTypeHistPk) {
        this.cmTypeHistPk = cmTypeHistPk;
    }

    public long getCmTypePk() {
        return cmTypePk;
    }

    public void setCmTypePk(long cmTypePk) {
        this.cmTypePk = cmTypePk;
    }

    public long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(long typeRev) {
        this.typeRev = typeRev;
    }

    public Long getTypeOrder() {
        return typeOrder;
    }

    public void setTypeOrder(Long typeOrder) {
        this.typeOrder = typeOrder;
    }

    public Long getDefaultDateDue() {
        return defaultDateDue;
    }

    public void setDefaultDateDue(Long defaultDateDue) {
        this.defaultDateDue = defaultDateDue;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getTypeDesc() {
        return typeDesc;
    }

    public void setTypeDesc(String typeDesc) {
        this.typeDesc = typeDesc;
    }

    public String getCmStyle() {
        return cmStyle;
    }

    public void setCmStyle(String cmStyle) {
        this.cmStyle = cmStyle;
    }

    public String getAutoAssignAuthorWcl() {
        return autoAssignAuthorWcl;
    }

    public void setAutoAssignAuthorWcl(String autoAssignAuthorWcl) {
        this.autoAssignAuthorWcl = autoAssignAuthorWcl;
    }

    public String getAutoAssignAuthorWa() {
        return autoAssignAuthorWa;
    }

    public void setAutoAssignAuthorWa(String autoAssignAuthorWa) {
        this.autoAssignAuthorWa = autoAssignAuthorWa;
    }

    public String getActivateParallelEmails() {
        return activateParallelEmails;
    }

    public void setActivateParallelEmails(String activateParallelEmails) {
        this.activateParallelEmails = activateParallelEmails;
    }

    public String getEditTaskPlanDateComplete() {
        return editTaskPlanDateComplete;
    }

    public String getRestrictTaskCompletion() {
        return restrictTaskCompletion;
    }

    public void setRestrictTaskCompletion(String restrictTaskCompletion) {
        this.restrictTaskCompletion = restrictTaskCompletion;
    }

    public void setEditTaskPlanDateComplete(String editTaskPlanDateComplete) {
        this.editTaskPlanDateComplete = editTaskPlanDateComplete;
    }

    public String getLoginApprWpAssignee() {
        return loginApprWpAssignee;
    }

    public void setLoginApprWpAssignee(String loginApprWpAssignee) {
        this.loginApprWpAssignee = loginApprWpAssignee;
    }

    public String getLoginApprWpCcEmail() {
        return loginApprWpCcEmail;
    }

    public void setLoginApprWpCcEmail(String loginApprWpCcEmail) {
        this.loginApprWpCcEmail = loginApprWpCcEmail;
    }

    public String getLoginApprWpPriInterCont() {
        return loginApprWpPriInterCont;
    }

    public void setLoginApprWpPriInterCont(String loginApprWpPriInterCont) {
        this.loginApprWpPriInterCont = loginApprWpPriInterCont;
    }

    public String getLoginApprWclAssignee() {
        return loginApprWclAssignee;
    }

    public void setLoginApprWclAssignee(String loginApprWclAssignee) {
        this.loginApprWclAssignee = loginApprWclAssignee;
    }

    public String getLoginApprWclCcEmail() {
        return loginApprWclCcEmail;
    }

    public void setLoginApprWclCcEmail(String loginApprWclCcEmail) {
        this.loginApprWclCcEmail = loginApprWclCcEmail;
    }

    public String getLoginApprWclPriInterCont() {
        return loginApprWclPriInterCont;
    }

    public void setLoginApprWclPriInterCont(String loginApprWclPriInterCont) {
        this.loginApprWclPriInterCont = loginApprWclPriInterCont;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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

    public Long getEscNotifyNew() {
        return escNotifyNew;
    }

    public void setEscNotifyNew(Long escNotifyNew) {
        this.escNotifyNew = escNotifyNew;
    }

    public Long getEscOverdueNew() {
        return escOverdueNew;
    }

    public void setEscOverdueNew(Long escOverdueNew) {
        this.escOverdueNew = escOverdueNew;
    }

    public Long getEscNotifyWp() {
        return escNotifyWp;
    }

    public void setEscNotifyWp(Long escNotifyWp) {
        this.escNotifyWp = escNotifyWp;
    }

    public Long getEscOverdueWp() {
        return escOverdueWp;
    }

    public void setEscOverdueWp(Long escOverdueWp) {
        this.escOverdueWp = escOverdueWp;
    }

    public Long getEscNotifyWa() {
        return escNotifyWa;
    }

    public void setEscNotifyWa(Long escNotifyWa) {
        this.escNotifyWa = escNotifyWa;
    }

    public Long getEscOverdueWa() {
        return escOverdueWa;
    }

    public void setEscOverdueWa(Long escOverdueWa) {
        this.escOverdueWa = escOverdueWa;
    }

    public Long getEscNotifyWcl() {
        return escNotifyWcl;
    }

    public void setEscNotifyWcl(Long escNotifyWcl) {
        this.escNotifyWcl = escNotifyWcl;
    }

    public Long getEscOverdueWcl() {
        return escOverdueWcl;
    }

    public void setEscOverdueWcl(Long escOverdueWcl) {
        this.escOverdueWcl = escOverdueWcl;
    }

    public String getForceCmSummary() {
        return forceCmSummary;
    }

    public void setForceCmSummary(String forceCmSummary) {
        this.forceCmSummary = forceCmSummary;
    }

    public String getSnValidate() {
        return snValidate;
    }

    public void setSnValidate(String snValidate) {
        this.snValidate = snValidate;
    }

    public String getPnValidate() {
        return pnValidate;
    }

    public void setPnValidate(String pnValidate) {
        this.pnValidate = pnValidate;
    }

    public String getContractValidate() {
        return contractValidate;
    }

    public void setContractValidate(String contractValidate) {
        this.contractValidate = contractValidate;
    }

    public String getProjectValidate() {
        return projectValidate;
    }

    public void setProjectValidate(String projectValidate) {
        this.projectValidate = projectValidate;
    }

    public String getPoNumberValidate() {
        return poNumberValidate;
    }

    public void setPoNumberValidate(String poNumberValidate) {
        this.poNumberValidate = poNumberValidate;
    }

    public String getProgramValidate() {
        return programValidate;
    }

    public void setProgramValidate(String programValidate) {
        this.programValidate = programValidate;
    }

    public String getCustomerNumberValidate() {
        return customerNumberValidate;
    }

    public void setCustomerNumberValidate(String customerNumberValidate) {
        this.customerNumberValidate = customerNumberValidate;
    }

    public String getReqlinkedCaClsBefCompCm() {
        return reqlinkedCaClsBefCompCm;
    }

    public void setReqlinkedCaClsBefCompCm(String reqlinkedCaClsBefCompCm) {
        this.reqlinkedCaClsBefCompCm = reqlinkedCaClsBefCompCm;
    }

    public String getTransferTextGenCA() {
        return transferTextGenCA;
    }

    public void setTransferTextGenCA(String transferTextGenCA) {
        this.transferTextGenCA = transferTextGenCA;
    }

    public String getUseCmTypeToCaTypeRel() {
        return useCmTypeToCaTypeRel;
    }

    public void setUseCmTypeToCaTypeRel(String useCmTypeToCaTypeRel) {
        this.useCmTypeToCaTypeRel = useCmTypeToCaTypeRel;
    }

    public String getReqCategoryCode() {
        return reqCategoryCode;
    }

    public void setReqCategoryCode(String reqCategoryCode) {
        this.reqCategoryCode = reqCategoryCode;
    }

    public String getReqChangeClassification() {
        return reqChangeClassification;
    }

    public void setReqChangeClassification(String reqChangeClassification) {
        this.reqChangeClassification = reqChangeClassification;
    }

    public String getReqChangeDesc() {
        return reqChangeDesc;
    }

    public void setReqChangeDesc(String reqChangeDesc) {
        this.reqChangeDesc = reqChangeDesc;
    }

    public String getReqChangeEffectivity() {
        return reqChangeEffectivity;
    }

    public void setReqChangeEffectivity(String reqChangeEffectivity) {
        this.reqChangeEffectivity = reqChangeEffectivity;
    }

    public String getReqChangePriority() {
        return reqChangePriority;
    }

    public void setReqChangePriority(String reqChangePriority) {
        this.reqChangePriority = reqChangePriority;
    }

    public String getReqReasonForChange() {
        return reqReasonForChange;
    }

    public void setReqReasonForChange(String reqReasonForChange) {
        this.reqReasonForChange = reqReasonForChange;
    }

    public String getAlwVdFromNew() {
        return alwVdFromNew;
    }

    public void setAlwVdFromNew(String alwVdFromNew) {
        this.alwVdFromNew = alwVdFromNew;
    }

    public String getAlwVdFromWp() {
        return alwVdFromWp;
    }

    public void setAlwVdFromWp(String alwVdFromWp) {
        this.alwVdFromWp = alwVdFromWp;
    }

    public String getAlwVdFromWa() {
        return alwVdFromWa;
    }

    public void setAlwVdFromWa(String alwVdFromWa) {
        this.alwVdFromWa = alwVdFromWa;
    }

    public String getAlwVdFromWcl() {
        return alwVdFromWcl;
    }

    public void setAlwVdFromWcl(String alwVdFromWcl) {
        this.alwVdFromWcl = alwVdFromWcl;
    }

    public String getAlwVdFromCls() {
        return alwVdFromCls;
    }

    public void setAlwVdFromCls(String alwVdFromCls) {
        this.alwVdFromCls = alwVdFromCls;
    }

    public String getRestrictCls() {
        return restrictCls;
    }

    public void setRestrictCls(String restrictCls) {
        this.restrictCls = restrictCls;
    }

    public String getAlwRvrsFromCls() {
        return alwRvrsFromCls;
    }

    public void setAlwRvrsFromCls(String alwRvrsFromCls) {
        this.alwRvrsFromCls = alwRvrsFromCls;
    }

    public String getRvrsCmntPrmpt() {
        return rvrsCmntPrmpt;
    }

    public void setRvrsCmntPrmpt(String rvrsCmntPrmpt) {
        this.rvrsCmntPrmpt = rvrsCmntPrmpt;
    }

    public String getForceReverseComment() {
        return forceReverseComment;
    }

    public void setForceReverseComment(String forceReverseComment) {
        this.forceReverseComment = forceReverseComment;
    }

    public String getReasCmntPrmpt() {
        return reasCmntPrmpt;
    }

    public void setReasCmntPrmpt(String reasCmntPrmpt) {
        this.reasCmntPrmpt = reasCmntPrmpt;
    }

    public String getForceReassignComment() {
        return forceReassignComment;
    }

    public void setForceReassignComment(String forceReassignComment) {
        this.forceReassignComment = forceReassignComment;
    }

    public String getResetEscIfReassign() {
        return resetEscIfReassign;
    }

    public void setResetEscIfReassign(String resetEscIfReassign) {
        this.resetEscIfReassign = resetEscIfReassign;
    }

    public String getLimitReassignToAuthor() {
        return limitReassignToAuthor;
    }

    public void setLimitReassignToAuthor(String limitReassignToAuthor) {
        this.limitReassignToAuthor = limitReassignToAuthor;
    }

    public String getLockSupplierFld() {
        return lockSupplierFld;
    }

    public void setLockSupplierFld(String lockSupplierFld) {
        this.lockSupplierFld = lockSupplierFld;
    }

    public String getLockPnFld() {
        return lockPnFld;
    }

    public void setLockPnFld(String lockPnFld) {
        this.lockPnFld = lockPnFld;
    }

    public String getLockContractFld() {
        return lockContractFld;
    }

    public void setLockContractFld(String lockContractFld) {
        this.lockContractFld = lockContractFld;
    }

    public String getLockProjectFld() {
        return lockProjectFld;
    }

    public void setLockProjectFld(String lockProjectFld) {
        this.lockProjectFld = lockProjectFld;
    }

    public String getLockPoFld() {
        return lockPoFld;
    }

    public void setLockPoFld(String lockPoFld) {
        this.lockPoFld = lockPoFld;
    }

    public String getLockPlannerFld() {
        return lockPlannerFld;
    }

    public void setLockPlannerFld(String lockPlannerFld) {
        this.lockPlannerFld = lockPlannerFld;
    }

    public String getLockProgramFld() {
        return lockProgramFld;
    }

    public void setLockProgramFld(String lockProgramFld) {
        this.lockProgramFld = lockProgramFld;
    }

    public String getLockCustomerNumber() {
        return lockCustomerNumber;
    }

    public void setLockCustomerNumber(String lockCustomerNumber) {
        this.lockCustomerNumber = lockCustomerNumber;
    }

    public String getLockPoLineFld() {
        return lockPoLineFld;
    }

    public void setLockPoLineFld(String lockPoLineFld) {
        this.lockPoLineFld = lockPoLineFld;
    }

    public String getLockSiteCode() {
        return lockSiteCode;
    }

    public void setLockSiteCode(String lockSiteCode) {
        this.lockSiteCode = lockSiteCode;
    }

    public String getLockBuyerFld() {
        return lockBuyerFld;
    }

    public void setLockBuyerFld(String lockBuyerFld) {
        this.lockBuyerFld = lockBuyerFld;
    }

    public String getOwnerValidate() {
        return ownerValidate;
    }

    public void setOwnerValidate(String ownerValidate) {
        this.ownerValidate = ownerValidate;
    }

    public String getNotifiTempltWarnUser() {
        return notifiTempltWarnUser;
    }

    public void setNotifiTempltWarnUser(String notifiTempltWarnUser) {
        this.notifiTempltWarnUser = notifiTempltWarnUser;
    }

    public String getNotifiTempltEscalation() {
        return notifiTempltEscalation;
    }

    public void setNotifiTempltEscalation(String notifiTempltEscalation) {
        this.notifiTempltEscalation = notifiTempltEscalation;
    }

    public String getReqTaskActionDueDate() {
        return reqTaskActionDueDate;
    }

    public void setReqTaskActionDueDate(String reqTaskActionDueDate) {
        this.reqTaskActionDueDate = reqTaskActionDueDate;
    }

    public String getSendTaskEmailAssigned() {
        return sendTaskEmailAssigned;
    }

    public void setSendTaskEmailAssigned(String sendTaskEmailAssigned) {
        this.sendTaskEmailAssigned = sendTaskEmailAssigned;
    }

    public String getSendTaskEmailApproved() {
        return sendTaskEmailApproved;
    }

    public void setSendTaskEmailApproved(String sendTaskEmailApproved) {
        this.sendTaskEmailApproved = sendTaskEmailApproved;
    }

    public String getSendTaskEmailPrior() {
        return sendTaskEmailPrior;
    }

    public void setSendTaskEmailPrior(String sendTaskEmailPrior) {
        this.sendTaskEmailPrior = sendTaskEmailPrior;
    }

    public String getUseEmailForCm() {
        return useEmailForCm;
    }

    public void setUseEmailForCm(String useEmailForCm) {
        this.useEmailForCm = useEmailForCm;
    }

    public String getNotifiTempltTaskCompleted() {
        return notifiTempltTaskCompleted;
    }

    public void setNotifiTempltTaskCompleted(String notifiTempltTaskCompleted) {
        this.notifiTempltTaskCompleted = notifiTempltTaskCompleted;
    }

    public String getNotiTempltAssigned() {
        return notiTempltAssigned;
    }

    public void setNotiTempltAssigned(String notiTempltAssigned) {
        this.notiTempltAssigned = notiTempltAssigned;
    }

    public String getNotifiTempltReassigned() {
        return notifiTempltReassigned;
    }

    public void setNotifiTempltReassigned(String notifiTempltReassigned) {
        this.notifiTempltReassigned = notifiTempltReassigned;
    }

    public String getSendEmailReassigned() {
        return sendEmailReassigned;
    }

    public void setSendEmailReassigned(String sendEmailReassigned) {
        this.sendEmailReassigned = sendEmailReassigned;
    }

    public Long getCommentsMtsn() {
        return commentsMtsn;
    }

    public void setCommentsMtsn(Long commentsMtsn) {
        this.commentsMtsn = commentsMtsn;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getUsingCaTrace() {
        return usingCaTrace;
    }

    public void setUsingCaTrace(String usingCaTrace) {
        this.usingCaTrace = usingCaTrace;
    }

    public String getForceChangeDisposition() {
        return forceChangeDisposition;
    }

    public void setForceChangeDisposition(String forceChangeDisposition) {
        this.forceChangeDisposition = forceChangeDisposition;
    }

    public String getValidateAssignedToDueDateWp() {
        return validateAssignedToDueDateWp;
    }

    public void setValidateAssignedToDueDateWp(String validateAssignedToDueDateWp) {
        this.validateAssignedToDueDateWp = validateAssignedToDueDateWp;
    }

    public String getFlowOverSupplier() {
        return flowOverSupplier;
    }

    public void setFlowOverSupplier(String flowOverSupplier) {
        this.flowOverSupplier = flowOverSupplier;
    }

    public String getFlowOverPartNumber() {
        return flowOverPartNumber;
    }

    public void setFlowOverPartNumber(String flowOverPartNumber) {
        this.flowOverPartNumber = flowOverPartNumber;
    }

    public String getFlowOverContract() {
        return flowOverContract;
    }

    public void setFlowOverContract(String flowOverContract) {
        this.flowOverContract = flowOverContract;
    }

    public String getFlowOverProject() {
        return flowOverProject;
    }

    public void setFlowOverProject(String flowOverProject) {
        this.flowOverProject = flowOverProject;
    }

    public String getFlowOverPoNumber() {
        return flowOverPoNumber;
    }

    public void setFlowOverPoNumber(String flowOverPoNumber) {
        this.flowOverPoNumber = flowOverPoNumber;
    }

    public String getFlowOverProductGroup() {
        return flowOverProductGroup;
    }

    public void setFlowOverProductGroup(String flowOverProductGroup) {
        this.flowOverProductGroup = flowOverProductGroup;
    }

    public String getFlowOverProgramCode() {
        return flowOverProgramCode;
    }

    public void setFlowOverProgramCode(String flowOverProgramCode) {
        this.flowOverProgramCode = flowOverProgramCode;
    }

    public String getFlowOverPlanner() {
        return flowOverPlanner;
    }

    public void setFlowOverPlanner(String flowOverPlanner) {
        this.flowOverPlanner = flowOverPlanner;
    }

    public String getFlowOverCustomer() {
        return flowOverCustomer;
    }

    public void setFlowOverCustomer(String flowOverCustomer) {
        this.flowOverCustomer = flowOverCustomer;
    }

    public String getFlowOverProductSubGroup() {
        return flowOverProductSubGroup;
    }

    public void setFlowOverProductSubGroup(String flowOverProductSubGroup) {
        this.flowOverProductSubGroup = flowOverProductSubGroup;
    }

    public String getFlowOverManufacturerPartNumber() {
        return flowOverManufacturerPartNumber;
    }

    public void setFlowOverManufacturerPartNumber(String flowOverManufacturerPartNumber) {
        this.flowOverManufacturerPartNumber = flowOverManufacturerPartNumber;
    }

    public String getFlowOverPartCriticality() {
        return flowOverPartCriticality;
    }

    public void setFlowOverPartCriticality(String flowOverPartCriticality) {
        this.flowOverPartCriticality = flowOverPartCriticality;
    }

    public String getFlowOverSalesOrderNumber() {
        return flowOverSalesOrderNumber;
    }

    public void setFlowOverSalesOrderNumber(String flowOverSalesOrderNumber) {
        this.flowOverSalesOrderNumber = flowOverSalesOrderNumber;
    }

    public String getFlowOverSalesOrderLineNumber() {
        return flowOverSalesOrderLineNumber;
    }

    public void setFlowOverSalesOrderLineNumber(String flowOverSalesOrderLineNumber) {
        this.flowOverSalesOrderLineNumber = flowOverSalesOrderLineNumber;
    }

    public String getFlowOverSiteCode() {
        return flowOverSiteCode;
    }

    public void setFlowOverSiteCode(String flowOverSiteCode) {
        this.flowOverSiteCode = flowOverSiteCode;
    }

    public String getFlowOverBuyer() {
        return flowOverBuyer;
    }

    public void setFlowOverBuyer(String flowOverBuyer) {
        this.flowOverBuyer = flowOverBuyer;
    }

    public String getFlowOverPriority() {
        return flowOverPriority;
    }

    public void setFlowOverPriority(String flowOverPriority) {
        this.flowOverPriority = flowOverPriority;
    }

    public String getFlowOverReleaseNumber() {
        return flowOverReleaseNumber;
    }

    public void setFlowOverReleaseNumber(String flowOverReleaseNumber) {
        this.flowOverReleaseNumber = flowOverReleaseNumber;
    }

    public String getFlowOverPartRevision() {
        return flowOverPartRevision;
    }

    public void setFlowOverPartRevision(String flowOverPartRevision) {
        this.flowOverPartRevision = flowOverPartRevision;
    }

    public String getFlowOverCommodityCode() {
        return flowOverCommodityCode;
    }

    public void setFlowOverCommodityCode(String flowOverCommodityCode) {
        this.flowOverCommodityCode = flowOverCommodityCode;
    }

    public String getFlowOverSummary() {
        return flowOverSummary;
    }

    public void setFlowOverSummary(String flowOverSummary) {
        this.flowOverSummary = flowOverSummary;
    }

    public String getFlowOverEndUsePartModelNumber() {
        return flowOverEndUsePartModelNumber;
    }

    public void setFlowOverEndUsePartModelNumber(String flowOverEndUsePartModelNumber) {
        this.flowOverEndUsePartModelNumber = flowOverEndUsePartModelNumber;
    }

    public String getFlowOverPartDescription() {
        return flowOverPartDescription;
    }

    public void setFlowOverPartDescription(String flowOverPartDescription) {
        this.flowOverPartDescription = flowOverPartDescription;
    }

    public String getFlowOverPoLineNumber() {
        return flowOverPoLineNumber;
    }

    public void setFlowOverPoLineNumber(String flowOverPoLineNumber) {
        this.flowOverPoLineNumber = flowOverPoLineNumber;
    }

    public String getFlowOverChangeDescription() {
        return flowOverChangeDescription;
    }

    public void setFlowOverChangeDescription(String flowOverChangeDescription) {
        this.flowOverChangeDescription = flowOverChangeDescription;
    }

    public String getRequireCommentOnDateExtended() {
        return requireCommentOnDateExtended;
    }

    public void setRequireCommentOnDateExtended(String requireCommentOnDateExtended) {
        this.requireCommentOnDateExtended = requireCommentOnDateExtended;
    }

    public String getCustomerNameValidate() {
        return customerNameValidate;
    }

    public void setCustomerNameValidate(String customerNameValidate) {
        this.customerNameValidate = customerNameValidate;
    }

    public String getLockCustomerName() {
        return lockCustomerName;
    }

    public void setLockCustomerName(String lockCustomerName) {
        this.lockCustomerName = lockCustomerName;
    }
}
