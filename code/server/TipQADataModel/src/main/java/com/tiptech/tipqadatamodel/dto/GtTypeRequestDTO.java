// LINT_TAG DF008D3D7609F0BD15DA7435D864E2CE2C915D69A71AEB2E564DABD9D67F7926
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.GtTypeExt;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.util.Date;

/**
 *
 * @author pankaj
 */
public class GtTypeRequestDTO extends BaseRequestDTO {
  
    private String gtype;
     private String gtypeDesc;
     private Long maintScreen;
     private Long typeOrder;
     private String locValidate;
     private String categoryValidate;
     private String repairValidate;
     private String employeeValidate;
     private String calDueConfig;
     private Long dfltNumInvTrans;
     private String calLabelPrint;
     private String usingNcTrace;
     private String calDueOnCkIn;
     private String calDueBfCkOut;
     private Long dfltNumDysCkO;
     private String woValidate;
     private String editCalEmployee;
     private String supValidate;
     private String poValidate;
     private String alwChkoutLtZero;
     private String defaultStockRoom;
     private long typeRev;
     @JsonSerialize(using=JsonDateDetailedSerializer.class)
     @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
     private Date revDate;
     private String whoModified;
     private String allowModDtTaken;
     private String calScreenDesc;
     private String lockCalStartdate;
     private String lockCalDueMaint;
     private String lockCalDueRslt;
     private String lockNextCalDate;
     private String calStdValidate;
     private String issuedToValidate;
     private String reqResultText;
     private String statusRequired;
     private Long gtGoodDays;
     private Long gtBadDays;
     private Integer escNotifyCalib;
     private Integer escOverdueCalib;
     private Integer escNotifyTran;
     private Integer escOverdueTran;
     private String pnValidate;
     private String statusValidate;
     private String procedureValidate;
     private String reqPassFail;
     private String editCompleteDate;
     private String businessUnit;
     private String transOutCaldue;
     private String chkOutVCaldue;
     private String calDueReq;
     private String certificateReq;
     private String toolClassValidate;
     private String fedSupplyCodeValidate;
     private String fedSupplyClassValidate;
     private String allowNullDateOfReturn;
     private String warnIfToolKitEmployee;
     private String warnIfToolKitSupplier;
     private String warnIfToolKitTransfer;
     private String warnDeletingCheckedOut;
     private Long commentsMtsn;
     private long attachmentGrp;
     private String manufacturerValidate;
     private String employeeValidateTrans;
     private String promptPasswd;
     private String reqNcCalComplete;
     private String reqNcClsCalComplete;
     private Integer escNotifyPm;
     private Integer escOverduePm;
     private String clearCalEscDue;
     private String clearTransEscDue;
     private String pmDueBfCkOut;
     private String chkOutVPmdue;
     private String transOutPmdue;
     private String pmDueOnCkIn;
     private String toolMfgOnly;
     private String toolFamily;
     private String toolFamilyValidate;
     private String toolNumbersEntered;
     private String alwPartialTstStationTrans;
     private String sendWarnDirectToEscid;
     private String calculateToolUsage;
     private String lockInDateCompleted;
     private String lockCalDueInSup;
     private String calDueOnRecalcStatus;
     private Long certReportMtsn;
     private String gageValidate;
     private String alwRecToolIfCalFail;
     private String chkOutIfCalFail;
     private String chkOutVIfCalFail;
     private String transOutIfCalFail;
     private String hidePropertyRecordTab;
     private String autoSequenceToolnumbers;
     private String forceAutoSequenceUse;
     private String sendProgramNotification;
     private String toolNumPrefix;
     private long toolNumIndex;
     private String chkOutCustomerCalDue;
     private String chkOutCustIfCalFail;
     private String chkOutCustomerPmDue;
     private String warnIfToolKitCustomer;
     private String calcCalibFreqEndOfMonth;
     private String contractValidate;
     private String projectValidate;
     private String editProject;
     private String editContract;
     private String useProjectToProgram;
     private String completedByValidate;
     private String excludeManufacturerSn;
     private long gtTypePk;
    private String ccPrimaryLocationContact;
     private String ccSecondaryLocationContact;
     private String ccAlternateLocationContact;
     private boolean isNew;
     private String manageCalibByStatus;
     
     private String commentsText;
     private boolean commentsTextEdited;
     private String certReportText;
     private boolean certReportTextEdited;
     
     private Boolean useHistory;
     private GtTypeExt gtTypeExt;
     private boolean currentBUOnly;
     private String lockWarehouse;
     private String warehouseValidate;
     private String requireToolClass;

    public String getCcPrimaryLocationContact() {
        return ccPrimaryLocationContact;
    }

    public void setCcPrimaryLocationContact(String ccPrimaryLocationContact) {
        this.ccPrimaryLocationContact = ccPrimaryLocationContact;
    }

    public String getCcSecondaryLocationContact() {
        return ccSecondaryLocationContact;
    }

    public void setCcSecondaryLocationContact(String ccSecondaryLocationContact) {
        this.ccSecondaryLocationContact = ccSecondaryLocationContact;
    }

    public String getCcAlternateLocationContact() {
        return ccAlternateLocationContact;
    }

    public void setCcAlternateLocationContact(String ccAlternateLocationContact) {
        this.ccAlternateLocationContact = ccAlternateLocationContact;
    }

    public long getGtTypePk() {
        return gtTypePk;
    }

    public void setGtTypePk(long gtTypePk) {
        this.gtTypePk = gtTypePk;
    }

    public Boolean isUseHistory() {
        return useHistory;
    }

    public void setUseHistory(Boolean useHistory) {
        this.useHistory = useHistory;
    }

    public String getCommentsText() {
        return commentsText;
    }

    public void setCommentsText(String commentsText) {
        this.commentsText = commentsText;
    }

    public boolean isCommentsTextEdited() {
        return commentsTextEdited;
    }

    public void setCommentsTextEdited(boolean commentsTextEdited) {
        this.commentsTextEdited = commentsTextEdited;
    }

    public String getCertReportText() {
        return certReportText;
    }

    public void setCertReportText(String certReportText) {
        this.certReportText = certReportText;
    }

    public boolean isCertReportTextEdited() {
        return certReportTextEdited;
    }

    public void setCertReportTextEdited(boolean certReportTextEdited) {
        this.certReportTextEdited = certReportTextEdited;
    }

    public String getGtype() {
        return gtype;
    }

    public void setGtype(String gtype) {
        this.gtype = gtype;
    }

    public String getGtypeDesc() {
        return gtypeDesc;
    }

    public void setGtypeDesc(String gtypeDesc) {
        this.gtypeDesc = gtypeDesc;
    }

    public Long getMaintScreen() {
        return maintScreen;
    }

    public void setMaintScreen(Long maintScreen) {
        this.maintScreen = maintScreen;
    }

    public Long getTypeOrder() {
        return typeOrder;
    }

    public void setTypeOrder(Long typeOrder) {
        this.typeOrder = typeOrder;
    }

    public String getLocValidate() {
        return locValidate;
    }

    public void setLocValidate(String locValidate) {
        this.locValidate = locValidate;
    }

    public String getCategoryValidate() {
        return categoryValidate;
    }

    public void setCategoryValidate(String categoryValidate) {
        this.categoryValidate = categoryValidate;
    }

    public String getRepairValidate() {
        return repairValidate;
    }

    public void setRepairValidate(String repairValidate) {
        this.repairValidate = repairValidate;
    }

    public String getEmployeeValidate() {
        return employeeValidate;
    }

    public void setEmployeeValidate(String employeeValidate) {
        this.employeeValidate = employeeValidate;
    }

    public String getCalDueConfig() {
        return calDueConfig;
    }

    public void setCalDueConfig(String calDueConfig) {
        this.calDueConfig = calDueConfig;
    }

    public Long getDfltNumInvTrans() {
        return dfltNumInvTrans;
    }

    public void setDfltNumInvTrans(Long dfltNumInvTrans) {
        this.dfltNumInvTrans = dfltNumInvTrans;
    }

    public String getCalLabelPrint() {
        return calLabelPrint;
    }

    public void setCalLabelPrint(String calLabelPrint) {
        this.calLabelPrint = calLabelPrint;
    }

    public String getUsingNcTrace() {
        return usingNcTrace;
    }

    public void setUsingNcTrace(String usingNcTrace) {
        this.usingNcTrace = usingNcTrace;
    }

    public String getCalDueOnCkIn() {
        return calDueOnCkIn;
    }

    public void setCalDueOnCkIn(String calDueOnCkIn) {
        this.calDueOnCkIn = calDueOnCkIn;
    }

    public String getCalDueBfCkOut() {
        return calDueBfCkOut;
    }

    public void setCalDueBfCkOut(String calDueBfCkOut) {
        this.calDueBfCkOut = calDueBfCkOut;
    }

    public Long getDfltNumDysCkO() {
        return dfltNumDysCkO;
    }

    public void setDfltNumDysCkO(Long dfltNumDysCkO) {
        this.dfltNumDysCkO = dfltNumDysCkO;
    }

    public String getWoValidate() {
        return woValidate;
    }

    public void setWoValidate(String woValidate) {
        this.woValidate = woValidate;
    }

    public String getEditCalEmployee() {
        return editCalEmployee;
    }

    public void setEditCalEmployee(String editCalEmployee) {
        this.editCalEmployee = editCalEmployee;
    }

    public String getSupValidate() {
        return supValidate;
    }

    public void setSupValidate(String supValidate) {
        this.supValidate = supValidate;
    }

    public String getPoValidate() {
        return poValidate;
    }

    public void setPoValidate(String poValidate) {
        this.poValidate = poValidate;
    }

    public String getAlwChkoutLtZero() {
        return alwChkoutLtZero;
    }

    public void setAlwChkoutLtZero(String alwChkoutLtZero) {
        this.alwChkoutLtZero = alwChkoutLtZero;
    }

    public String getDefaultStockRoom() {
        return defaultStockRoom;
    }

    public void setDefaultStockRoom(String defaultStockRoom) {
        this.defaultStockRoom = defaultStockRoom;
    }

    public long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(long typeRev) {
        this.typeRev = typeRev;
    }

    public Date getRevDate() {
        return revDate;
    }

    public void setRevDate(Date revDate) {
        this.revDate = revDate;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getAllowModDtTaken() {
        return allowModDtTaken;
    }

    public void setAllowModDtTaken(String allowModDtTaken) {
        this.allowModDtTaken = allowModDtTaken;
    }

    public String getCalScreenDesc() {
        return calScreenDesc;
    }

    public void setCalScreenDesc(String calScreenDesc) {
        this.calScreenDesc = calScreenDesc;
    }

    public String getLockCalStartdate() {
        return lockCalStartdate;
    }

    public void setLockCalStartdate(String lockCalStartdate) {
        this.lockCalStartdate = lockCalStartdate;
    }

    public String getLockCalDueMaint() {
        return lockCalDueMaint;
    }

    public void setLockCalDueMaint(String lockCalDueMaint) {
        this.lockCalDueMaint = lockCalDueMaint;
    }

    public String getLockCalDueRslt() {
        return lockCalDueRslt;
    }

    public void setLockCalDueRslt(String lockCalDueRslt) {
        this.lockCalDueRslt = lockCalDueRslt;
    }

    public String getLockNextCalDate() {
        return lockNextCalDate;
    }

    public void setLockNextCalDate(String lockNextCalDate) {
        this.lockNextCalDate = lockNextCalDate;
    }

    public String getCalStdValidate() {
        return calStdValidate;
    }

    public void setCalStdValidate(String calStdValidate) {
        this.calStdValidate = calStdValidate;
    }

    public String getIssuedToValidate() {
        return issuedToValidate;
    }

    public void setIssuedToValidate(String issuedToValidate) {
        this.issuedToValidate = issuedToValidate;
    }

    public String getReqResultText() {
        return reqResultText;
    }

    public void setReqResultText(String reqResultText) {
        this.reqResultText = reqResultText;
    }

    public String getStatusRequired() {
        return statusRequired;
    }

    public void setStatusRequired(String statusRequired) {
        this.statusRequired = statusRequired;
    }

    public Long getGtGoodDays() {
        return gtGoodDays;
    }

    public void setGtGoodDays(Long gtGoodDays) {
        this.gtGoodDays = gtGoodDays;
    }

    public Long getGtBadDays() {
        return gtBadDays;
    }

    public void setGtBadDays(Long gtBadDays) {
        this.gtBadDays = gtBadDays;
    }

    public Integer getEscNotifyCalib() {
        return escNotifyCalib;
    }

    public void setEscNotifyCalib(Integer escNotifyCalib) {
        this.escNotifyCalib = escNotifyCalib;
    }

    public Integer getEscOverdueCalib() {
        return escOverdueCalib;
    }

    public void setEscOverdueCalib(Integer escOverdueCalib) {
        this.escOverdueCalib = escOverdueCalib;
    }

    public Integer getEscNotifyTran() {
        return escNotifyTran;
    }

    public void setEscNotifyTran(Integer escNotifyTran) {
        this.escNotifyTran = escNotifyTran;
    }

    public Integer getEscOverdueTran() {
        return escOverdueTran;
    }

    public void setEscOverdueTran(Integer escOverdueTran) {
        this.escOverdueTran = escOverdueTran;
    }

    public String getPnValidate() {
        return pnValidate;
    }

    public void setPnValidate(String pnValidate) {
        this.pnValidate = pnValidate;
    }

    public String getStatusValidate() {
        return statusValidate;
    }

    public void setStatusValidate(String statusValidate) {
        this.statusValidate = statusValidate;
    }

    public String getProcedureValidate() {
        return procedureValidate;
    }

    public void setProcedureValidate(String procedureValidate) {
        this.procedureValidate = procedureValidate;
    }

    public String getReqPassFail() {
        return reqPassFail;
    }

    public void setReqPassFail(String reqPassFail) {
        this.reqPassFail = reqPassFail;
    }

    public String getEditCompleteDate() {
        return editCompleteDate;
    }

    public void setEditCompleteDate(String editCompleteDate) {
        this.editCompleteDate = editCompleteDate;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getTransOutCaldue() {
        return transOutCaldue;
    }

    public void setTransOutCaldue(String transOutCaldue) {
        this.transOutCaldue = transOutCaldue;
    }

    public String getChkOutVCaldue() {
        return chkOutVCaldue;
    }

    public void setChkOutVCaldue(String chkOutVCaldue) {
        this.chkOutVCaldue = chkOutVCaldue;
    }

    public String getCalDueReq() {
        return calDueReq;
    }

    public void setCalDueReq(String calDueReq) {
        this.calDueReq = calDueReq;
    }

    public String getCertificateReq() {
        return certificateReq;
    }

    public void setCertificateReq(String certificateReq) {
        this.certificateReq = certificateReq;
    }

    public String getToolClassValidate() {
        return toolClassValidate;
    }

    public void setToolClassValidate(String toolClassValidate) {
        this.toolClassValidate = toolClassValidate;
    }

    public String getFedSupplyCodeValidate() {
        return fedSupplyCodeValidate;
    }

    public void setFedSupplyCodeValidate(String fedSupplyCodeValidate) {
        this.fedSupplyCodeValidate = fedSupplyCodeValidate;
    }

    public String getFedSupplyClassValidate() {
        return fedSupplyClassValidate;
    }

    public void setFedSupplyClassValidate(String fedSupplyClassValidate) {
        this.fedSupplyClassValidate = fedSupplyClassValidate;
    }

    public String getAllowNullDateOfReturn() {
        return allowNullDateOfReturn;
    }

    public void setAllowNullDateOfReturn(String allowNullDateOfReturn) {
        this.allowNullDateOfReturn = allowNullDateOfReturn;
    }

    public String getWarnIfToolKitEmployee() {
        return warnIfToolKitEmployee;
    }

    public void setWarnIfToolKitEmployee(String warnIfToolKitEmployee) {
        this.warnIfToolKitEmployee = warnIfToolKitEmployee;
    }

    public String getWarnIfToolKitSupplier() {
        return warnIfToolKitSupplier;
    }

    public void setWarnIfToolKitSupplier(String warnIfToolKitSupplier) {
        this.warnIfToolKitSupplier = warnIfToolKitSupplier;
    }

    public String getWarnIfToolKitTransfer() {
        return warnIfToolKitTransfer;
    }

    public void setWarnIfToolKitTransfer(String warnIfToolKitTransfer) {
        this.warnIfToolKitTransfer = warnIfToolKitTransfer;
    }

    public String getWarnDeletingCheckedOut() {
        return warnDeletingCheckedOut;
    }

    public void setWarnDeletingCheckedOut(String warnDeletingCheckedOut) {
        this.warnDeletingCheckedOut = warnDeletingCheckedOut;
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

    public String getManufacturerValidate() {
        return manufacturerValidate;
    }

    public void setManufacturerValidate(String manufacturerValidate) {
        this.manufacturerValidate = manufacturerValidate;
    }

    public String getEmployeeValidateTrans() {
        return employeeValidateTrans;
    }

    public void setEmployeeValidateTrans(String employeeValidateTrans) {
        this.employeeValidateTrans = employeeValidateTrans;
    }

    public String getPromptPasswd() {
        return promptPasswd;
    }

    public void setPromptPasswd(String promptPasswd) {
        this.promptPasswd = promptPasswd;
    }

    public String getReqNcCalComplete() {
        return reqNcCalComplete;
    }

    public void setReqNcCalComplete(String reqNcCalComplete) {
        this.reqNcCalComplete = reqNcCalComplete;
    }

    public String getReqNcClsCalComplete() {
        return reqNcClsCalComplete;
    }

    public void setReqNcClsCalComplete(String reqNcClsCalComplete) {
        this.reqNcClsCalComplete = reqNcClsCalComplete;
    }

    public Integer getEscNotifyPm() {
        return escNotifyPm;
    }

    public void setEscNotifyPm(Integer escNotifyPm) {
        this.escNotifyPm = escNotifyPm;
    }

    public Integer getEscOverduePm() {
        return escOverduePm;
    }

    public void setEscOverduePm(Integer escOverduePm) {
        this.escOverduePm = escOverduePm;
    }

    public String getClearCalEscDue() {
        return clearCalEscDue;
    }

    public void setClearCalEscDue(String clearCalEscDue) {
        this.clearCalEscDue = clearCalEscDue;
    }

    public String getClearTransEscDue() {
        return clearTransEscDue;
    }

    public void setClearTransEscDue(String clearTransEscDue) {
        this.clearTransEscDue = clearTransEscDue;
    }

    public String getPmDueBfCkOut() {
        return pmDueBfCkOut;
    }

    public void setPmDueBfCkOut(String pmDueBfCkOut) {
        this.pmDueBfCkOut = pmDueBfCkOut;
    }

    public String getChkOutVPmdue() {
        return chkOutVPmdue;
    }

    public void setChkOutVPmdue(String chkOutVPmdue) {
        this.chkOutVPmdue = chkOutVPmdue;
    }

    public String getTransOutPmdue() {
        return transOutPmdue;
    }

    public void setTransOutPmdue(String transOutPmdue) {
        this.transOutPmdue = transOutPmdue;
    }

    public String getPmDueOnCkIn() {
        return pmDueOnCkIn;
    }

    public void setPmDueOnCkIn(String pmDueOnCkIn) {
        this.pmDueOnCkIn = pmDueOnCkIn;
    }

    public String getToolMfgOnly() {
        return toolMfgOnly;
    }

    public void setToolMfgOnly(String toolMfgOnly) {
        this.toolMfgOnly = toolMfgOnly;
    }

    public String getToolFamily() {
        return toolFamily;
    }

    public void setToolFamily(String toolFamily) {
        this.toolFamily = toolFamily;
    }

    public String getToolFamilyValidate() {
        return toolFamilyValidate;
    }

    public void setToolFamilyValidate(String toolFamilyValidate) {
        this.toolFamilyValidate = toolFamilyValidate;
    }

    public String getToolNumbersEntered() {
        return toolNumbersEntered;
    }

    public void setToolNumbersEntered(String toolNumbersEntered) {
        this.toolNumbersEntered = toolNumbersEntered;
    }

    public String getAlwPartialTstStationTrans() {
        return alwPartialTstStationTrans;
    }

    public void setAlwPartialTstStationTrans(String alwPartialTstStationTrans) {
        this.alwPartialTstStationTrans = alwPartialTstStationTrans;
    }

    public String getSendWarnDirectToEscid() {
        return sendWarnDirectToEscid;
    }

    public void setSendWarnDirectToEscid(String sendWarnDirectToEscid) {
        this.sendWarnDirectToEscid = sendWarnDirectToEscid;
    }

    public String getCalculateToolUsage() {
        return calculateToolUsage;
    }

    public void setCalculateToolUsage(String calculateToolUsage) {
        this.calculateToolUsage = calculateToolUsage;
    }

    public String getLockInDateCompleted() {
        return lockInDateCompleted;
    }

    public void setLockInDateCompleted(String lockInDateCompleted) {
        this.lockInDateCompleted = lockInDateCompleted;
    }

    public String getLockCalDueInSup() {
        return lockCalDueInSup;
    }

    public void setLockCalDueInSup(String lockCalDueInSup) {
        this.lockCalDueInSup = lockCalDueInSup;
    }

    public String getCalDueOnRecalcStatus() {
        return calDueOnRecalcStatus;
    }

    public void setCalDueOnRecalcStatus(String calDueOnRecalcStatus) {
        this.calDueOnRecalcStatus = calDueOnRecalcStatus;
    }

    public Long getCertReportMtsn() {
        return certReportMtsn;
    }

    public void setCertReportMtsn(Long certReportMtsn) {
        this.certReportMtsn = certReportMtsn;
    }

    public String getGageValidate() {
        return gageValidate;
    }

    public void setGageValidate(String gageValidate) {
        this.gageValidate = gageValidate;
    }

    public String getAlwRecToolIfCalFail() {
        return alwRecToolIfCalFail;
    }

    public void setAlwRecToolIfCalFail(String alwRecToolIfCalFail) {
        this.alwRecToolIfCalFail = alwRecToolIfCalFail;
    }

    public String getChkOutIfCalFail() {
        return chkOutIfCalFail;
    }

    public void setChkOutIfCalFail(String chkOutIfCalFail) {
        this.chkOutIfCalFail = chkOutIfCalFail;
    }

    public String getChkOutVIfCalFail() {
        return chkOutVIfCalFail;
    }

    public void setChkOutVIfCalFail(String chkOutVIfCalFail) {
        this.chkOutVIfCalFail = chkOutVIfCalFail;
    }

    public String getTransOutIfCalFail() {
        return transOutIfCalFail;
    }

    public void setTransOutIfCalFail(String transOutIfCalFail) {
        this.transOutIfCalFail = transOutIfCalFail;
    }

    public String getHidePropertyRecordTab() {
        return hidePropertyRecordTab;
    }

    public void setHidePropertyRecordTab(String hidePropertyRecordTab) {
        this.hidePropertyRecordTab = hidePropertyRecordTab;
    }

    public String getAutoSequenceToolnumbers() {
        return autoSequenceToolnumbers;
    }

    public void setAutoSequenceToolnumbers(String autoSequenceToolnumbers) {
        this.autoSequenceToolnumbers = autoSequenceToolnumbers;
    }

    public String getForceAutoSequenceUse() {
        return forceAutoSequenceUse;
    }

    public void setForceAutoSequenceUse(String forceAutoSequenceUse) {
        this.forceAutoSequenceUse = forceAutoSequenceUse;
    }

    public String getSendProgramNotification() {
        return sendProgramNotification;
    }

    public void setSendProgramNotification(String sendProgramNotification) {
        this.sendProgramNotification = sendProgramNotification;
    }

    public String getToolNumPrefix() {
        return toolNumPrefix;
    }

    public void setToolNumPrefix(String toolNumPrefix) {
        this.toolNumPrefix = toolNumPrefix;
    }

    public long getToolNumIndex() {
        return toolNumIndex;
    }

    public void setToolNumIndex(long toolNumIndex) {
        this.toolNumIndex = toolNumIndex;
    }

    public String getChkOutCustomerCalDue() {
        return chkOutCustomerCalDue;
    }

    public void setChkOutCustomerCalDue(String chkOutCustomerCalDue) {
        this.chkOutCustomerCalDue = chkOutCustomerCalDue;
    }

    public String getChkOutCustIfCalFail() {
        return chkOutCustIfCalFail;
    }

    public void setChkOutCustIfCalFail(String chkOutCustIfCalFail) {
        this.chkOutCustIfCalFail = chkOutCustIfCalFail;
    }

    public String getChkOutCustomerPmDue() {
        return chkOutCustomerPmDue;
    }

    public void setChkOutCustomerPmDue(String chkOutCustomerPmDue) {
        this.chkOutCustomerPmDue = chkOutCustomerPmDue;
    }

    public String getWarnIfToolKitCustomer() {
        return warnIfToolKitCustomer;
    }

    public void setWarnIfToolKitCustomer(String warnIfToolKitCustomer) {
        this.warnIfToolKitCustomer = warnIfToolKitCustomer;
    }

    public String getCalcCalibFreqEndOfMonth() {
        return calcCalibFreqEndOfMonth;
    }

    public void setCalcCalibFreqEndOfMonth(String calcCalibFreqEndOfMonth) {
        this.calcCalibFreqEndOfMonth = calcCalibFreqEndOfMonth;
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

    public String getEditProject() {
        return editProject;
    }

    public void setEditProject(String editProject) {
        this.editProject = editProject;
    }

    public String getEditContract() {
        return editContract;
    }

    public void setEditContract(String editContract) {
        this.editContract = editContract;
    }

    public String getUseProjectToProgram() {
        return useProjectToProgram;
    }

    public void setUseProjectToProgram(String useProjectToProgram) {
        this.useProjectToProgram = useProjectToProgram;
    }

    public String getCompletedByValidate() {
        return completedByValidate;
    }

    public void setCompletedByValidate(String completedByValidate) {
        this.completedByValidate = completedByValidate;
    }

    public String getExcludeManufacturerSn() {
        return excludeManufacturerSn;
    }

    public void setExcludeManufacturerSn(String excludeManufacturerSn) {
        this.excludeManufacturerSn = excludeManufacturerSn;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getManageCalibByStatus() {
        return manageCalibByStatus;
    }

    public void setManageCalibByStatus(String manageCalibByStatus) {
        this.manageCalibByStatus = manageCalibByStatus;
    }

    public GtTypeExt getGtTypeExt() {
        return gtTypeExt;
    }

    public void setGtTypeExt(GtTypeExt gtTypeExt) {
        this.gtTypeExt = gtTypeExt;
    }

    public boolean isCurrentBUOnly() {
        return currentBUOnly;
    }

    public void setCurrentBUOnly(boolean currentBUOnly) {
        this.currentBUOnly = currentBUOnly;
    }

    public String getLockWarehouse() {
        return lockWarehouse;
    }

    public void setLockWarehouse(String lockWarehouse) {
        this.lockWarehouse = lockWarehouse;
    }

    public String getWarehouseValidate() {
        return warehouseValidate;
    }

    public void setWarehouseValidate(String warehouseValidate) {
        this.warehouseValidate = warehouseValidate;
    }
    
    public String getRequireToolClass() {
        return requireToolClass;
    }

    public void setRequireToolClass(String requireToolClass) {
        this.requireToolClass = requireToolClass;
    }

    @Override
    public String toString() {
        return "GtTypeRequestDTO{" + "gtype=" + gtype + ", gtypeDesc=" + gtypeDesc + ", maintScreen=" + maintScreen + ", typeOrder=" + typeOrder + ", locValidate=" + locValidate + ", categoryValidate=" + categoryValidate + ", repairValidate=" + repairValidate + ", employeeValidate=" + employeeValidate + ", calDueConfig=" + calDueConfig + ", dfltNumInvTrans=" + dfltNumInvTrans + ", calLabelPrint=" + calLabelPrint + ", usingNcTrace=" + usingNcTrace + ", calDueOnCkIn=" + calDueOnCkIn + ", calDueBfCkOut=" + calDueBfCkOut + ", dfltNumDysCkO=" + dfltNumDysCkO + ", woValidate=" + woValidate + ", editCalEmployee=" + editCalEmployee + ", supValidate=" + supValidate + ", poValidate=" + poValidate + ", alwChkoutLtZero=" + alwChkoutLtZero + ", defaultStockRoom=" + defaultStockRoom + ", typeRev=" + typeRev + ", revDate=" + revDate + ", whoModified=" + whoModified + ", allowModDtTaken=" + allowModDtTaken + ", calScreenDesc=" + calScreenDesc + ", lockCalStartdate=" + lockCalStartdate + ", lockCalDueMaint=" + lockCalDueMaint + ", lockCalDueRslt=" + lockCalDueRslt + ", lockNextCalDate=" + lockNextCalDate + ", calStdValidate=" + calStdValidate + ", issuedToValidate=" + issuedToValidate + ", reqResultText=" + reqResultText + ", statusRequired=" + statusRequired + ", gtGoodDays=" + gtGoodDays + ", gtBadDays=" + gtBadDays + ", escNotifyCalib=" + escNotifyCalib + ", escOverdueCalib=" + escOverdueCalib + ", escNotifyTran=" + escNotifyTran + ", escOverdueTran=" + escOverdueTran + ", pnValidate=" + pnValidate + ", statusValidate=" + statusValidate + ", procedureValidate=" + procedureValidate + ", reqPassFail=" + reqPassFail + ", editCompleteDate=" + editCompleteDate + ", businessUnit=" + businessUnit + ", transOutCaldue=" + transOutCaldue + ", chkOutVCaldue=" + chkOutVCaldue + ", calDueReq=" + calDueReq + ", certificateReq=" + certificateReq + ", toolClassValidate=" + toolClassValidate + ", fedSupplyCodeValidate=" + fedSupplyCodeValidate + ", fedSupplyClassValidate=" + fedSupplyClassValidate + ", allowNullDateOfReturn=" + allowNullDateOfReturn + ", warnIfToolKitEmployee=" + warnIfToolKitEmployee + ", warnIfToolKitSupplier=" + warnIfToolKitSupplier + ", warnIfToolKitTransfer=" + warnIfToolKitTransfer + ", warnDeletingCheckedOut=" + warnDeletingCheckedOut + ", commentsMtsn=" + commentsMtsn + ", attachmentGrp=" + attachmentGrp + ", manufacturerValidate=" + manufacturerValidate + ", employeeValidateTrans=" + employeeValidateTrans + ", promptPasswd=" + promptPasswd + ", reqNcCalComplete=" + reqNcCalComplete + ", reqNcClsCalComplete=" + reqNcClsCalComplete + ", escNotifyPm=" + escNotifyPm + ", escOverduePm=" + escOverduePm + ", clearCalEscDue=" + clearCalEscDue + ", clearTransEscDue=" + clearTransEscDue + ", pmDueBfCkOut=" + pmDueBfCkOut + ", chkOutVPmdue=" + chkOutVPmdue + ", transOutPmdue=" + transOutPmdue + ", pmDueOnCkIn=" + pmDueOnCkIn + ", toolMfgOnly=" + toolMfgOnly + ", toolFamily=" + toolFamily + ", toolFamilyValidate=" + toolFamilyValidate + ", toolNumbersEntered=" + toolNumbersEntered + ", alwPartialTstStationTrans=" + alwPartialTstStationTrans + ", sendWarnDirectToEscid=" + sendWarnDirectToEscid + ", calculateToolUsage=" + calculateToolUsage + ", lockInDateCompleted=" + lockInDateCompleted + ", lockCalDueInSup=" + lockCalDueInSup + ", calDueOnRecalcStatus=" + calDueOnRecalcStatus + ", certReportMtsn=" + certReportMtsn + ", gageValidate=" + gageValidate + ", alwRecToolIfCalFail=" + alwRecToolIfCalFail + ", chkOutIfCalFail=" + chkOutIfCalFail + ", chkOutVIfCalFail=" + chkOutVIfCalFail + ", transOutIfCalFail=" + transOutIfCalFail + ", hidePropertyRecordTab=" + hidePropertyRecordTab + ", autoSequenceToolnumbers=" + autoSequenceToolnumbers + ", forceAutoSequenceUse=" + forceAutoSequenceUse + ", sendProgramNotification=" + sendProgramNotification + ", toolNumPrefix=" + toolNumPrefix + ", toolNumIndex=" + toolNumIndex + ", chkOutCustomerCalDue=" + chkOutCustomerCalDue + ", chkOutCustIfCalFail=" + chkOutCustIfCalFail + ", chkOutCustomerPmDue=" + chkOutCustomerPmDue + ", warnIfToolKitCustomer=" + warnIfToolKitCustomer + ", calcCalibFreqEndOfMonth=" + calcCalibFreqEndOfMonth + ", contractValidate=" + contractValidate + ", projectValidate=" + projectValidate + ", editProject=" + editProject + ", editContract=" + editContract + ", useProjectToProgram=" + useProjectToProgram + ", completedByValidate=" + completedByValidate + ", excludeManufacturerSn=" + excludeManufacturerSn + ", gtTypePk=" + gtTypePk + ", ccPrimaryLocationContact=" + ccPrimaryLocationContact + ", ccSecondaryLocationContact=" + ccSecondaryLocationContact + ", ccAlternateLocationContact=" + ccAlternateLocationContact + ", isNew=" + isNew + ", manageCalibByStatus=" + manageCalibByStatus + ", commentsText=" + commentsText + ", commentsTextEdited=" + commentsTextEdited + ", certReportText=" + certReportText + ", certReportTextEdited=" + certReportTextEdited + ", useHistory=" + useHistory + '}';
    }     
}
