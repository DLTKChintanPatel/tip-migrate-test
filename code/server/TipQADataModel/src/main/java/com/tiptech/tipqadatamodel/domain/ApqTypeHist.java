// LINT_TAG EF3556AA1F8DBF6AF0064839ECFC6D87216632C141D1BE32484C90F71E2A5D8B

package com.tiptech.tipqadatamodel.domain;


import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class ApqTypeHist extends DomainBase {
    private long apqTypePk;
    private String type;
    private long typeRev;
    private String typeDesc;
    private String approveAssignmnt;
    private String waitClsAssignmnt;
    private String alwVdFromNew;
    private String alwVdFromWp;
    private String alwVdFromWa;
    private String alwVdFromWcl;
    private String alwVdFromCls;
    private String restrictTaskCompletion;
    private String editTaskPlanDateComplete;
    private String activateParallelEmails;
    private String restrictCls;
    private String alwRvrsFromCls;
    private String rvrsCmntPrmpt;
    private String forceReverseComment;
    private String reasCmntPrmpt;
    private String forceReassignComment;
    private String resetEscIfReassign;
    private String limitReassignToAuthor;
    private String sendEmailReassigned;
    private String notifiTempltReassigned;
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
    private String statusForTaskEmail;
    private String sendTaskEmailPrior;
    private String notiTempltAssigned;
    private String notifiTempltTaskCompleted;
    private Long commentsMtsn;
    private long attachmentGrp;
    private String forceApqSummary;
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
    private String poNumberValidate;
    private String snValidate;
    private String pnValidate;
    private String contractValidate;
    private String projectValidate;
    private String customerNumberValidate;
    private String programValidate;
    private String ownerValidate;
    private String businessUnit;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    private String whoModified;
    private Long typeOrder;
    private String autoAssignAuthorWa;
    private String autoAssignAuthorWcl;
    private String useEmailForApq;
    private long apqTypeHistPk;
    private String scheduleAutomation;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date nextRunDate;

    private String validateAssignedToDueDateWp;
    private String requireCommentOnDateExtended;
    private String customerNameValidate;
    private String lockCustomerName;

    public long getApqTypePk() {
        return apqTypePk;
    }

    public void setApqTypePk(long apqTypePk) {
        this.apqTypePk = apqTypePk;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(long typeRev) {
        this.typeRev = typeRev;
    }

    public String getTypeDesc() {
        return typeDesc;
    }

    public void setTypeDesc(String typeDesc) {
        this.typeDesc = typeDesc;
    }

    public String getApproveAssignmnt() {
        return approveAssignmnt;
    }

    public void setApproveAssignmnt(String approveAssignmnt) {
        this.approveAssignmnt = approveAssignmnt;
    }

    public String getWaitClsAssignmnt() {
        return waitClsAssignmnt;
    }

    public void setWaitClsAssignmnt(String waitClsAssignmnt) {
        this.waitClsAssignmnt = waitClsAssignmnt;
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

    public String getRestrictTaskCompletion() {
        return restrictTaskCompletion;
    }

    public void setRestrictTaskCompletion(String restrictTaskCompletion) {
        this.restrictTaskCompletion = restrictTaskCompletion;
    }

    public String getEditTaskPlanDateComplete() {
        return editTaskPlanDateComplete;
    }

    public void setEditTaskPlanDateComplete(String editTaskPlanDateComplete) {
        this.editTaskPlanDateComplete = editTaskPlanDateComplete;
    }

    public String getActivateParallelEmails() {
        return activateParallelEmails;
    }

    public void setActivateParallelEmails(String activateParallelEmails) {
        this.activateParallelEmails = activateParallelEmails;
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

    public String getSendEmailReassigned() {
        return sendEmailReassigned;
    }

    public void setSendEmailReassigned(String sendEmailReassigned) {
        this.sendEmailReassigned = sendEmailReassigned;
    }

    public String getNotifiTempltReassigned() {
        return notifiTempltReassigned;
    }

    public void setNotifiTempltReassigned(String notifiTempltReassigned) {
        this.notifiTempltReassigned = notifiTempltReassigned;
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

    public String getStatusForTaskEmail() {
        return statusForTaskEmail;
    }

    public void setStatusForTaskEmail(String statusForTaskEmail) {
        this.statusForTaskEmail = statusForTaskEmail;
    }

    public String getSendTaskEmailPrior() {
        return sendTaskEmailPrior;
    }

    public void setSendTaskEmailPrior(String sendTaskEmailPrior) {
        this.sendTaskEmailPrior = sendTaskEmailPrior;
    }

    public String getNotiTempltAssigned() {
        return notiTempltAssigned;
    }

    public void setNotiTempltAssigned(String notiTempltAssigned) {
        this.notiTempltAssigned = notiTempltAssigned;
    }

    public String getNotifiTempltTaskCompleted() {
        return notifiTempltTaskCompleted;
    }

    public void setNotifiTempltTaskCompleted(String notifiTempltTaskCompleted) {
        this.notifiTempltTaskCompleted = notifiTempltTaskCompleted;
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

    public String getForceApqSummary() {
        return forceApqSummary;
    }

    public void setForceApqSummary(String forceApqSummary) {
        this.forceApqSummary = forceApqSummary;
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

    public String getPoNumberValidate() {
        return poNumberValidate;
    }

    public void setPoNumberValidate(String poNumberValidate) {
        this.poNumberValidate = poNumberValidate;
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

    public String getCustomerNumberValidate() {
        return customerNumberValidate;
    }

    public void setCustomerNumberValidate(String customerNumberValidate) {
        this.customerNumberValidate = customerNumberValidate;
    }

    public String getProgramValidate() {
        return programValidate;
    }

    public void setProgramValidate(String programValidate) {
        this.programValidate = programValidate;
    }

    public String getOwnerValidate() {
        return ownerValidate;
    }

    public void setOwnerValidate(String ownerValidate) {
        this.ownerValidate = ownerValidate;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Long getTypeOrder() {
        return typeOrder;
    }

    public void setTypeOrder(Long typeOrder) {
        this.typeOrder = typeOrder;
    }

    public String getAutoAssignAuthorWa() {
        return autoAssignAuthorWa;
    }

    public void setAutoAssignAuthorWa(String autoAssignAuthorWa) {
        this.autoAssignAuthorWa = autoAssignAuthorWa;
    }

    public String getAutoAssignAuthorWcl() {
        return autoAssignAuthorWcl;
    }

    public void setAutoAssignAuthorWcl(String autoAssignAuthorWcl) {
        this.autoAssignAuthorWcl = autoAssignAuthorWcl;
    }

    public String getUseEmailForApq() {
        return useEmailForApq;
    }

    public void setUseEmailForApq(String useEmailForApq) {
        this.useEmailForApq = useEmailForApq;
    }

    public long getApqTypeHistPk() {
        return apqTypeHistPk;
    }

    public void setApqTypeHistPk(long apqTypeHistPk) {
        this.apqTypeHistPk = apqTypeHistPk;
    }

    public String getScheduleAutomation() {
        return scheduleAutomation;
    }

    public void setScheduleAutomation(String scheduleAutomation) {
        this.scheduleAutomation = scheduleAutomation;
    }

    public Date getNextRunDate() {
        return nextRunDate;
    }

    public void setNextRunDate(Date nextRunDate) {
        this.nextRunDate = nextRunDate;
    }

    public String getValidateAssignedToDueDateWp() {
        return validateAssignedToDueDateWp;
    }

    public void setValidateAssignedToDueDateWp(String validateAssignedToDueDateWp) {
        this.validateAssignedToDueDateWp = validateAssignedToDueDateWp;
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
