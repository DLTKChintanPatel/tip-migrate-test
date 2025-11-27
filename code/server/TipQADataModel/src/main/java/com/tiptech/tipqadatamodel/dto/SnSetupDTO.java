// LINT_TAG C191930DA0C7BFB62406FCE7E25DA0FBAF0C522C49FB2896445E7A1C5FBC50E1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import jakarta.persistence.Basic;
import jakarta.persistence.FetchType;
import jakarta.persistence.Lob;
import java.sql.Clob;
import java.sql.SQLException;
import java.util.Date;

/**
 *
 * @author Paul
 */
public class SnSetupDTO {

    private long snSetupPk;
    private long snsetupSn;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date revisionDate;
    private String revisedBy;
    private String snValidate;
    private String pnValidate;
    private String woValidate;
    private String defectValidate;
    private String cnfgUSnValidate;
    private String cnfgLSnValidate;
    private String RNmbrValidate;
    private String componentValidate;
    private String supplierValidate;
    private String custSnValidate;
    private String snPrefix;
    private String snUniqueOrSnPn;
    private String csnUniqOrSnPn;
    private String dfltWaveOpCode;
    private String dfltLabelOpCode;
    private String dfltStockOpCode;
    private String dfltScrapOpCode;
    private String dfltReAsgnOpcde;
    private String skipDefectNoPF;
    private String usingNcTrace;
    private String updtNxtRtedOpcd;
    private String updtQueTimeHrs;
    private String updtWoStatus;
    private String reqCnfmDfctInfo;
    private String snGtrThanWoQty;
    private String firstShiftStart;
    private String firstShiftEnd;
    private String secondShiftStart;
    private String secondShiftEnd;
    private String thirdShiftStart;
    private String thirdShiftEnd;
    private String snEnterOrSnAss;
    private String employeeValidate;
    private Long licensedUsers;
    private String operationValidate;
    private String allowDupLl;
    private String setRetstReinspct;
    private String alwRetstReinspct;
    private String dfltEssOpCode;
    private String checkPartRev;
    private String dfltUnAsgnOpcde;
    private String useSnFromRi;
    private String lockPartRev;
    private String revFromBomRecv;
    private String businessUnit;
    private String lockUlConfgCmnt;
    private String substPartRev;
    private String usingSpecInstructions;
    private String invokeTraceControl;
    private String invokeTraceControlDevice;
    private String clearAllTiFields;
    private Long commentsMtsn;
    private long attachmentGrp;
    private String receiverValidate;
    private String dateCodeValidate;
    private String lotCodeValidate;
    private String substPartNumber;
    private String useOperationToDefectRel;
    private String workCenterValidate;
    private String allowDateCodeEntry;
    private String disableCompDetails;
    private String suppressNonTraceItems;
    private String incrementBomRevisionTrace;
    private String updateBomFromItemMaster;
    private String validateConfigAfterChange;
    private String allowCommentWithZeroDefect;
    private String promptTestInspPrint;
    private String heatCodeValidate;
    private String traceCodeValidate;
    private String activateTraceItemConfig;
    private String allowMultipleTiEntry;
    private String enableConfigUpdate;
    private String useEffDateToCreateConfig;
    private String woConfigEffDate;
    private String useRefdesigCompFromBom;
    private String lowerWorkOrderValidate;
    private String defaultAllowRevDiffValue;
    private String substWorkOrder;
    private String moveOpcodeAfterPart;
    private String updateOpcodeInConfigChain;
    private String filterOpcodeFindForm;
    private String updateConfigFromBom;
    private String autoCreateConfiguration;
    private String allowPhantomSnAssign;
    private String defaultOpcodeConfig;
    private String activateRevDiffCheck;
    private String ignoreTraceByUid;
    private String validateLowerLevelComplete;
    private String enableLowerQaConfirm;
    private String useAllRevsWhenUsingBom;
    private String useDevHistRecsOnly;
    private String gageValidate;
    private String toolNumbersEntered;
    private String requireGotoUsesSnpn;
    private String removeFailChainChildRecs;
    private String lockOpcodeOnFailChain;
    private String warnIfRetestInsp;
    private String lowerRevFromBomRecv;
    private String forceCompDetailsByDefect;
    private String componentSnValidate;
    private String componentHeatValidate;
    private String componentDateValidate;
    private String componentLotValidate;
    private String componentTraceValidate;
    private String componentRefDesigValidate;
    private String validatePhantomNextAssembly;
    private String deviceApprSkillLevel;
    private String showAllNcViewConfig;
    private String allowDevApprOpenNc;
    private String allowSuppressExtParts;
    private String showItemMasterPartRev;
    private String showInspectionPartRev;
    private String showWoInfoOnInspection;
    private String useAltOpDeviceApproval;
    private String contractValidate;
    private String lockContractFld;
    private String projectValidate;
    private String lockProjectFld;
    private String requireStepOrder;
    private String requireStepOrderSub;
    private String turnOffPartRevSpecInst;
    private String substPartRevSpecInst;
    private String prvntDevApprIncompWoRoute; //prvntDeviceApprIncompleteWoRoutingInspOps;
    private String evalLlLotCodeAsWo;

    // from ext
    private String alwDvaprSerialAccept;   //allowDeviceApprSerialNumRtvDispoAndSubseqAccept;
    private String evlNonroutSpcFailAsExcept;
    private String pvtDvaprSerialNoAcptRidis; //prvntDeviceApprSerialNumWithoutAcceptRiDispo;
    private String pvtDvaprSerialNoAcptIpdis; //prvntDeviceApprSerialNumWithoutAcceptIpDispo;
    private String showAllNonUniqTraceByRi; //showAllNonUniqueRiTraceByException;
    private String showAllNonUniqTraceByIp; //showAllNonUniqueIpTraceByException;
    private String showSerialSntestInspFail; //showAllSerializedSnTestInspectionFailuresAsException;
    private String inventoryItemNumberValidate;
    private String shelfLifeExpireValidate;
    private String shelfLifeWipExpireValidate;
    private String enableLowerTraceConfEmail;
    private String notifyTemplate;
    private String includeWoTravelerInGenealogy;
    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    private Clob traceReportConfig;
    private String intervalWarningTemplate;
    private String evalWoCompFailAsExcept;

    // non db fields
    private String traceReportConfigString;

    // not in any table
    private String isActive = "F";
    private String commentsText;
    private String isCommentRevised;

    public SnSetupDTO() {
    }

    public long getSnSetupPk() {
        return snSetupPk;
    }

    public void setSnSetupPk(long snSetupPk) {
        this.snSetupPk = snSetupPk;
    }

    public void setEnableLowerTraceConfEmail(String enableLowerTraceConfEmail) {
        this.enableLowerTraceConfEmail = enableLowerTraceConfEmail;
    }

    public String getEnableLowerTraceConfEmail() {
        return enableLowerTraceConfEmail;
    }

    public long getSnsetupSn() {
        return snsetupSn;
    }

    public void setSnsetupSn(long snsetupSn) {
        this.snsetupSn = snsetupSn;
    }

    public void setInventoryItemNumberValidate(String inventoryItemNumberValidate) {
        this.inventoryItemNumberValidate = inventoryItemNumberValidate;
    }

    public String getInventoryItemNumberValidate() {
        return inventoryItemNumberValidate;
    }

    public Date getRevisionDate() {
        return revisionDate;
    }

    public void setRevisionDate(Date revisionDate) {
        this.revisionDate = revisionDate;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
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

    public String getWoValidate() {
        return woValidate;
    }

    public void setWoValidate(String woValidate) {
        this.woValidate = woValidate;
    }

    public String getDefectValidate() {
        return defectValidate;
    }

    public void setDefectValidate(String defectValidate) {
        this.defectValidate = defectValidate;
    }

    public String getCnfgUSnValidate() {
        return cnfgUSnValidate;
    }

    public void setCnfgUSnValidate(String cnfgUSnValidate) {
        this.cnfgUSnValidate = cnfgUSnValidate;
    }

    public String getCnfgLSnValidate() {
        return cnfgLSnValidate;
    }

    public void setCnfgLSnValidate(String cnfgLSnValidate) {
        this.cnfgLSnValidate = cnfgLSnValidate;
    }

    public String getRNmbrValidate() {
        return RNmbrValidate;
    }

    public void setRNmbrValidate(String RNmbrValidate) {
        this.RNmbrValidate = RNmbrValidate;
    }

    public String getComponentValidate() {
        return componentValidate;
    }

    public void setComponentValidate(String componentValidate) {
        this.componentValidate = componentValidate;
    }

    public String getSupplierValidate() {
        return supplierValidate;
    }

    public void setSupplierValidate(String supplierValidate) {
        this.supplierValidate = supplierValidate;
    }

    public String getCustSnValidate() {
        return custSnValidate;
    }

    public void setCustSnValidate(String custSnValidate) {
        this.custSnValidate = custSnValidate;
    }

    public String getSnPrefix() {
        return snPrefix;
    }

    public void setSnPrefix(String snPrefix) {
        this.snPrefix = snPrefix;
    }

    public String getSnUniqueOrSnPn() {
        return snUniqueOrSnPn;
    }

    public void setSnUniqueOrSnPn(String snUniqueOrSnPn) {
        this.snUniqueOrSnPn = snUniqueOrSnPn;
    }

    public String getCsnUniqOrSnPn() {
        return csnUniqOrSnPn;
    }

    public void setCsnUniqOrSnPn(String csnUniqOrSnPn) {
        this.csnUniqOrSnPn = csnUniqOrSnPn;
    }

    public String getDfltWaveOpCode() {
        return dfltWaveOpCode;
    }

    public void setDfltWaveOpCode(String dfltWaveOpCode) {
        this.dfltWaveOpCode = dfltWaveOpCode;
    }

    public String getDfltLabelOpCode() {
        return dfltLabelOpCode;
    }

    public void setDfltLabelOpCode(String dfltLabelOpCode) {
        this.dfltLabelOpCode = dfltLabelOpCode;
    }

    public String getDfltStockOpCode() {
        return dfltStockOpCode;
    }

    public void setDfltStockOpCode(String dfltStockOpCode) {
        this.dfltStockOpCode = dfltStockOpCode;
    }

    public String getDfltScrapOpCode() {
        return dfltScrapOpCode;
    }

    public void setDfltScrapOpCode(String dfltScrapOpCode) {
        this.dfltScrapOpCode = dfltScrapOpCode;
    }

    public String getDfltReAsgnOpcde() {
        return dfltReAsgnOpcde;
    }

    public void setDfltReAsgnOpcde(String dfltReAsgnOpcde) {
        this.dfltReAsgnOpcde = dfltReAsgnOpcde;
    }

    public String getSkipDefectNoPF() {
        return skipDefectNoPF;
    }

    public void setSkipDefectNoPF(String skipDefectNoPF) {
        this.skipDefectNoPF = skipDefectNoPF;
    }

    public String getUsingNcTrace() {
        return usingNcTrace;
    }

    public void setUsingNcTrace(String usingNcTrace) {
        this.usingNcTrace = usingNcTrace;
    }

    public String getUpdtNxtRtedOpcd() {
        return updtNxtRtedOpcd;
    }

    public void setUpdtNxtRtedOpcd(String updtNxtRtedOpcd) {
        this.updtNxtRtedOpcd = updtNxtRtedOpcd;
    }

    public String getUpdtQueTimeHrs() {
        return updtQueTimeHrs;
    }

    public void setUpdtQueTimeHrs(String updtQueTimeHrs) {
        this.updtQueTimeHrs = updtQueTimeHrs;
    }

    public String getUpdtWoStatus() {
        return updtWoStatus;
    }

    public void setUpdtWoStatus(String updtWoStatus) {
        this.updtWoStatus = updtWoStatus;
    }

    public String getReqCnfmDfctInfo() {
        return reqCnfmDfctInfo;
    }

    public void setReqCnfmDfctInfo(String reqCnfmDfctInfo) {
        this.reqCnfmDfctInfo = reqCnfmDfctInfo;
    }

    public String getSnGtrThanWoQty() {
        return snGtrThanWoQty;
    }

    public void setSnGtrThanWoQty(String snGtrThanWoQty) {
        this.snGtrThanWoQty = snGtrThanWoQty;
    }

    public String getFirstShiftStart() {
        return firstShiftStart;
    }

    public void setFirstShiftStart(String firstShiftStart) {
        this.firstShiftStart = firstShiftStart;
    }

    public String getFirstShiftEnd() {
        return firstShiftEnd;
    }

    public void setFirstShiftEnd(String firstShiftEnd) {
        this.firstShiftEnd = firstShiftEnd;
    }

    public String getSecondShiftStart() {
        return secondShiftStart;
    }

    public void setSecondShiftStart(String secondShiftStart) {
        this.secondShiftStart = secondShiftStart;
    }

    public String getSecondShiftEnd() {
        return secondShiftEnd;
    }

    public void setSecondShiftEnd(String secondShiftEnd) {
        this.secondShiftEnd = secondShiftEnd;
    }

    public String getThirdShiftStart() {
        return thirdShiftStart;
    }

    public void setThirdShiftStart(String thirdShiftStart) {
        this.thirdShiftStart = thirdShiftStart;
    }

    public String getThirdShiftEnd() {
        return thirdShiftEnd;
    }

    public void setThirdShiftEnd(String thirdShiftEnd) {
        this.thirdShiftEnd = thirdShiftEnd;
    }

    public String getSnEnterOrSnAss() {
        return snEnterOrSnAss;
    }

    public void setSnEnterOrSnAss(String snEnterOrSnAss) {
        this.snEnterOrSnAss = snEnterOrSnAss;
    }

    public String getEmployeeValidate() {
        return employeeValidate;
    }

    public void setEmployeeValidate(String employeeValidate) {
        this.employeeValidate = employeeValidate;
    }

    public Long getLicensedUsers() {
        return licensedUsers;
    }

    public void setLicensedUsers(Long licensedUsers) {
        this.licensedUsers = licensedUsers;
    }

    public String getOperationValidate() {
        return operationValidate;
    }

    public void setOperationValidate(String operationValidate) {
        this.operationValidate = operationValidate;
    }

    public String getAllowDupLl() {
        return allowDupLl;
    }

    public void setAllowDupLl(String allowDupLl) {
        this.allowDupLl = allowDupLl;
    }

    public String getSetRetstReinspct() {
        return setRetstReinspct;
    }

    public void setSetRetstReinspct(String setRetstReinspct) {
        this.setRetstReinspct = setRetstReinspct;
    }

    public String getAlwRetstReinspct() {
        return alwRetstReinspct;
    }

    public void setAlwRetstReinspct(String alwRetstReinspct) {
        this.alwRetstReinspct = alwRetstReinspct;
    }

    public String getDfltEssOpCode() {
        return dfltEssOpCode;
    }

    public void setDfltEssOpCode(String dfltEssOpCode) {
        this.dfltEssOpCode = dfltEssOpCode;
    }

    public String getCheckPartRev() {
        return checkPartRev;
    }

    public void setCheckPartRev(String checkPartRev) {
        this.checkPartRev = checkPartRev;
    }

    public String getDfltUnAsgnOpcde() {
        return dfltUnAsgnOpcde;
    }

    public void setDfltUnAsgnOpcde(String dfltUnAsgnOpcde) {
        this.dfltUnAsgnOpcde = dfltUnAsgnOpcde;
    }

    public String getUseSnFromRi() {
        return useSnFromRi;
    }

    public void setUseSnFromRi(String useSnFromRi) {
        this.useSnFromRi = useSnFromRi;
    }

    public String getLockPartRev() {
        return lockPartRev;
    }

    public void setLockPartRev(String lockPartRev) {
        this.lockPartRev = lockPartRev;
    }

    public String getRevFromBomRecv() {
        return revFromBomRecv;
    }

    public void setRevFromBomRecv(String revFromBomRecv) {
        this.revFromBomRecv = revFromBomRecv;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getLockUlConfgCmnt() {
        return lockUlConfgCmnt;
    }

    public void setLockUlConfgCmnt(String lockUlConfgCmnt) {
        this.lockUlConfgCmnt = lockUlConfgCmnt;
    }

    public String getSubstPartRev() {
        return substPartRev;
    }

    public void setSubstPartRev(String substPartRev) {
        this.substPartRev = substPartRev;
    }

    public String getUsingSpecInstructions() {
        return usingSpecInstructions;
    }

    public void setUsingSpecInstructions(String usingSpecInstructions) {
        this.usingSpecInstructions = usingSpecInstructions;
    }

    public String getInvokeTraceControl() {
        return invokeTraceControl;
    }

    public void setInvokeTraceControl(String invokeTraceControl) {
        this.invokeTraceControl = invokeTraceControl;
    }

    public String getInvokeTraceControlDevice() {
        return invokeTraceControlDevice;
    }

    public void setInvokeTraceControlDevice(String invokeTraceControlDevice) {
        this.invokeTraceControlDevice = invokeTraceControlDevice;
    }

    public String getClearAllTiFields() {
        return clearAllTiFields;
    }

    public void setClearAllTiFields(String clearAllTiFields) {
        this.clearAllTiFields = clearAllTiFields;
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

    public String getReceiverValidate() {
        return receiverValidate;
    }

    public void setReceiverValidate(String receiverValidate) {
        this.receiverValidate = receiverValidate;
    }

    public String getDateCodeValidate() {
        return dateCodeValidate;
    }

    public void setDateCodeValidate(String dateCodeValidate) {
        this.dateCodeValidate = dateCodeValidate;
    }

    public String getLotCodeValidate() {
        return lotCodeValidate;
    }

    public void setLotCodeValidate(String lotCodeValidate) {
        this.lotCodeValidate = lotCodeValidate;
    }

    public String getSubstPartNumber() {
        return substPartNumber;
    }

    public void setSubstPartNumber(String substPartNumber) {
        this.substPartNumber = substPartNumber;
    }

    public String getUseOperationToDefectRel() {
        return useOperationToDefectRel;
    }

    public void setUseOperationToDefectRel(String useOperationToDefectRel) {
        this.useOperationToDefectRel = useOperationToDefectRel;
    }

    public String getWorkCenterValidate() {
        return workCenterValidate;
    }

    public void setWorkCenterValidate(String workCenterValidate) {
        this.workCenterValidate = workCenterValidate;
    }

    public String getAllowDateCodeEntry() {
        return allowDateCodeEntry;
    }

    public void setAllowDateCodeEntry(String allowDateCodeEntry) {
        this.allowDateCodeEntry = allowDateCodeEntry;
    }

    public String getDisableCompDetails() {
        return disableCompDetails;
    }

    public void setDisableCompDetails(String disableCompDetails) {
        this.disableCompDetails = disableCompDetails;
    }

    public String getSuppressNonTraceItems() {
        return suppressNonTraceItems;
    }

    public void setSuppressNonTraceItems(String suppressNonTraceItems) {
        this.suppressNonTraceItems = suppressNonTraceItems;
    }

    public String getIncrementBomRevisionTrace() {
        return incrementBomRevisionTrace;
    }

    public void setIncrementBomRevisionTrace(String incrementBomRevisionTrace) {
        this.incrementBomRevisionTrace = incrementBomRevisionTrace;
    }

    public String getUpdateBomFromItemMaster() {
        return updateBomFromItemMaster;
    }

    public void setUpdateBomFromItemMaster(String updateBomFromItemMaster) {
        this.updateBomFromItemMaster = updateBomFromItemMaster;
    }

    public String getValidateConfigAfterChange() {
        return validateConfigAfterChange;
    }

    public void setValidateConfigAfterChange(String validateConfigAfterChange) {
        this.validateConfigAfterChange = validateConfigAfterChange;
    }

    public String getAllowCommentWithZeroDefect() {
        return allowCommentWithZeroDefect;
    }

    public void setAllowCommentWithZeroDefect(String allowCommentWithZeroDefect) {
        this.allowCommentWithZeroDefect = allowCommentWithZeroDefect;
    }

    public String getPromptTestInspPrint() {
        return promptTestInspPrint;
    }

    public void setPromptTestInspPrint(String promptTestInspPrint) {
        this.promptTestInspPrint = promptTestInspPrint;
    }

    public String getHeatCodeValidate() {
        return heatCodeValidate;
    }

    public void setHeatCodeValidate(String heatCodeValidate) {
        this.heatCodeValidate = heatCodeValidate;
    }

    public String getTraceCodeValidate() {
        return traceCodeValidate;
    }

    public void setTraceCodeValidate(String traceCodeValidate) {
        this.traceCodeValidate = traceCodeValidate;
    }

    public String getActivateTraceItemConfig() {
        return activateTraceItemConfig;
    }

    public void setActivateTraceItemConfig(String activateTraceItemConfig) {
        this.activateTraceItemConfig = activateTraceItemConfig;
    }

    public String getAllowMultipleTiEntry() {
        return allowMultipleTiEntry;
    }

    public void setAllowMultipleTiEntry(String allowMultipleTiEntry) {
        this.allowMultipleTiEntry = allowMultipleTiEntry;
    }

    public String getEnableConfigUpdate() {
        return enableConfigUpdate;
    }

    public void setEnableConfigUpdate(String enableConfigUpdate) {
        this.enableConfigUpdate = enableConfigUpdate;
    }

    public String getUseEffDateToCreateConfig() {
        return useEffDateToCreateConfig;
    }

    public void setUseEffDateToCreateConfig(String useEffDateToCreateConfig) {
        this.useEffDateToCreateConfig = useEffDateToCreateConfig;
    }

    public String getWoConfigEffDate() {
        return woConfigEffDate;
    }

    public void setWoConfigEffDate(String woConfigEffDate) {
        this.woConfigEffDate = woConfigEffDate;
    }

    public String getUseRefdesigCompFromBom() {
        return useRefdesigCompFromBom;
    }

    public void setUseRefdesigCompFromBom(String useRefdesigCompFromBom) {
        this.useRefdesigCompFromBom = useRefdesigCompFromBom;
    }

    public String getLowerWorkOrderValidate() {
        return lowerWorkOrderValidate;
    }

    public void setLowerWorkOrderValidate(String lowerWorkOrderValidate) {
        this.lowerWorkOrderValidate = lowerWorkOrderValidate;
    }

    public String getDefaultAllowRevDiffValue() {
        return defaultAllowRevDiffValue;
    }

    public void setDefaultAllowRevDiffValue(String defaultAllowRevDiffValue) {
        this.defaultAllowRevDiffValue = defaultAllowRevDiffValue;
    }

    public String getSubstWorkOrder() {
        return substWorkOrder;
    }

    public void setSubstWorkOrder(String substWorkOrder) {
        this.substWorkOrder = substWorkOrder;
    }

    public String getMoveOpcodeAfterPart() {
        return moveOpcodeAfterPart;
    }

    public void setMoveOpcodeAfterPart(String moveOpcodeAfterPart) {
        this.moveOpcodeAfterPart = moveOpcodeAfterPart;
    }

    public String getUpdateOpcodeInConfigChain() {
        return updateOpcodeInConfigChain;
    }

    public void setUpdateOpcodeInConfigChain(String updateOpcodeInConfigChain) {
        this.updateOpcodeInConfigChain = updateOpcodeInConfigChain;
    }

    public String getFilterOpcodeFindForm() {
        return filterOpcodeFindForm;
    }

    public void setFilterOpcodeFindForm(String filterOpcodeFindForm) {
        this.filterOpcodeFindForm = filterOpcodeFindForm;
    }

    public String getUpdateConfigFromBom() {
        return updateConfigFromBom;
    }

    public void setUpdateConfigFromBom(String updateConfigFromBom) {
        this.updateConfigFromBom = updateConfigFromBom;
    }

    public String getAutoCreateConfiguration() {
        return autoCreateConfiguration;
    }

    public void setAutoCreateConfiguration(String autoCreateConfiguration) {
        this.autoCreateConfiguration = autoCreateConfiguration;
    }

    public String getAllowPhantomSnAssign() {
        return allowPhantomSnAssign;
    }

    public void setAllowPhantomSnAssign(String allowPhantomSnAssign) {
        this.allowPhantomSnAssign = allowPhantomSnAssign;
    }

    public String getDefaultOpcodeConfig() {
        return defaultOpcodeConfig;
    }

    public void setDefaultOpcodeConfig(String defaultOpcodeConfig) {
        this.defaultOpcodeConfig = defaultOpcodeConfig;
    }

    public String getActivateRevDiffCheck() {
        return activateRevDiffCheck;
    }

    public void setActivateRevDiffCheck(String activateRevDiffCheck) {
        this.activateRevDiffCheck = activateRevDiffCheck;
    }

    public String getIgnoreTraceByUid() {
        return ignoreTraceByUid;
    }

    public void setIgnoreTraceByUid(String ignoreTraceByUid) {
        this.ignoreTraceByUid = ignoreTraceByUid;
    }

    public String getValidateLowerLevelComplete() {
        return validateLowerLevelComplete;
    }

    public void setValidateLowerLevelComplete(String validateLowerLevelComplete) {
        this.validateLowerLevelComplete = validateLowerLevelComplete;
    }

    public String getEnableLowerQaConfirm() {
        return enableLowerQaConfirm;
    }

    public void setEnableLowerQaConfirm(String enableLowerQaConfirm) {
        this.enableLowerQaConfirm = enableLowerQaConfirm;
    }

    public String getUseAllRevsWhenUsingBom() {
        return useAllRevsWhenUsingBom;
    }

    public void setUseAllRevsWhenUsingBom(String useAllRevsWhenUsingBom) {
        this.useAllRevsWhenUsingBom = useAllRevsWhenUsingBom;
    }

    public String getUseDevHistRecsOnly() {
        return useDevHistRecsOnly;
    }

    public void setUseDevHistRecsOnly(String useDevHistRecsOnly) {
        this.useDevHistRecsOnly = useDevHistRecsOnly;
    }

    public String getGageValidate() {
        return gageValidate;
    }

    public void setGageValidate(String gageValidate) {
        this.gageValidate = gageValidate;
    }

    public String getToolNumbersEntered() {
        return toolNumbersEntered;
    }

    public void setToolNumbersEntered(String toolNumbersEntered) {
        this.toolNumbersEntered = toolNumbersEntered;
    }

    public String getRequireGotoUsesSnpn() {
        return requireGotoUsesSnpn;
    }

    public void setRequireGotoUsesSnpn(String requireGotoUsesSnpn) {
        this.requireGotoUsesSnpn = requireGotoUsesSnpn;
    }

    public String getRemoveFailChainChildRecs() {
        return removeFailChainChildRecs;
    }

    public void setRemoveFailChainChildRecs(String removeFailChainChildRecs) {
        this.removeFailChainChildRecs = removeFailChainChildRecs;
    }

    public String getLockOpcodeOnFailChain() {
        return lockOpcodeOnFailChain;
    }

    public void setLockOpcodeOnFailChain(String lockOpcodeOnFailChain) {
        this.lockOpcodeOnFailChain = lockOpcodeOnFailChain;
    }

    public String getWarnIfRetestInsp() {
        return warnIfRetestInsp;
    }

    public void setWarnIfRetestInsp(String warnIfRetestInsp) {
        this.warnIfRetestInsp = warnIfRetestInsp;
    }

    public String getLowerRevFromBomRecv() {
        return lowerRevFromBomRecv;
    }

    public void setLowerRevFromBomRecv(String lowerRevFromBomRecv) {
        this.lowerRevFromBomRecv = lowerRevFromBomRecv;
    }

    public String getForceCompDetailsByDefect() {
        return forceCompDetailsByDefect;
    }

    public void setForceCompDetailsByDefect(String forceCompDetailsByDefect) {
        this.forceCompDetailsByDefect = forceCompDetailsByDefect;
    }

    public String getComponentSnValidate() {
        return componentSnValidate;
    }

    public void setComponentSnValidate(String componentSnValidate) {
        this.componentSnValidate = componentSnValidate;
    }

    public String getComponentHeatValidate() {
        return componentHeatValidate;
    }

    public void setComponentHeatValidate(String componentHeatValidate) {
        this.componentHeatValidate = componentHeatValidate;
    }

    public String getComponentDateValidate() {
        return componentDateValidate;
    }

    public void setComponentDateValidate(String componentDateValidate) {
        this.componentDateValidate = componentDateValidate;
    }

    public String getComponentLotValidate() {
        return componentLotValidate;
    }

    public void setComponentLotValidate(String componentLotValidate) {
        this.componentLotValidate = componentLotValidate;
    }

    public String getComponentTraceValidate() {
        return componentTraceValidate;
    }

    public void setComponentTraceValidate(String componentTraceValidate) {
        this.componentTraceValidate = componentTraceValidate;
    }

    public String getComponentRefDesigValidate() {
        return componentRefDesigValidate;
    }

    public void setComponentRefDesigValidate(String componentRefDesigValidate) {
        this.componentRefDesigValidate = componentRefDesigValidate;
    }

    public String getValidatePhantomNextAssembly() {
        return validatePhantomNextAssembly;
    }

    public void setValidatePhantomNextAssembly(String validatePhantomNextAssembly) {
        this.validatePhantomNextAssembly = validatePhantomNextAssembly;
    }

    public String getDeviceApprSkillLevel() {
        return deviceApprSkillLevel;
    }

    public void setDeviceApprSkillLevel(String deviceApprSkillLevel) {
        this.deviceApprSkillLevel = deviceApprSkillLevel;
    }

    public String getShowAllNcViewConfig() {
        return showAllNcViewConfig;
    }

    public void setShowAllNcViewConfig(String showAllNcViewConfig) {
        this.showAllNcViewConfig = showAllNcViewConfig;
    }

    public String getAllowDevApprOpenNc() {
        return allowDevApprOpenNc;
    }

    public void setAllowDevApprOpenNc(String allowDevApprOpenNc) {
        this.allowDevApprOpenNc = allowDevApprOpenNc;
    }

    public String getAllowSuppressExtParts() {
        return allowSuppressExtParts;
    }

    public void setAllowSuppressExtParts(String allowSuppressExtParts) {
        this.allowSuppressExtParts = allowSuppressExtParts;
    }

    public String getShowItemMasterPartRev() {
        return showItemMasterPartRev;
    }

    public void setShowItemMasterPartRev(String showItemMasterPartRev) {
        this.showItemMasterPartRev = showItemMasterPartRev;
    }

    public String getShowInspectionPartRev() {
        return showInspectionPartRev;
    }

    public void setShowInspectionPartRev(String showInspectionPartRev) {
        this.showInspectionPartRev = showInspectionPartRev;
    }

    public String getShowWoInfoOnInspection() {
        return showWoInfoOnInspection;
    }

    public void setShowWoInfoOnInspection(String showWoInfoOnInspection) {
        this.showWoInfoOnInspection = showWoInfoOnInspection;
    }

    public String getUseAltOpDeviceApproval() {
        return useAltOpDeviceApproval;
    }

    public void setUseAltOpDeviceApproval(String useAltOpDeviceApproval) {
        this.useAltOpDeviceApproval = useAltOpDeviceApproval;
    }

    public String getContractValidate() {
        return contractValidate;
    }

    public void setContractValidate(String contractValidate) {
        this.contractValidate = contractValidate;
    }

    public String getLockContractFld() {
        return lockContractFld;
    }

    public void setLockContractFld(String lockContractFld) {
        this.lockContractFld = lockContractFld;
    }

    public String getProjectValidate() {
        return projectValidate;
    }

    public void setProjectValidate(String projectValidate) {
        this.projectValidate = projectValidate;
    }

    public String getLockProjectFld() {
        return lockProjectFld;
    }

    public void setLockProjectFld(String lockProjectFld) {
        this.lockProjectFld = lockProjectFld;
    }

    public String getRequireStepOrder() {
        return requireStepOrder;
    }

    public void setRequireStepOrder(String requireStepOrder) {
        this.requireStepOrder = requireStepOrder;
    }

    public String getRequireStepOrderSub() {
        return requireStepOrderSub;
    }

    public void setRequireStepOrderSub(String requireStepOrderSub) {
        this.requireStepOrderSub = requireStepOrderSub;
    }

    public String getTurnOffPartRevSpecInst() {
        return turnOffPartRevSpecInst;
    }

    public void setTurnOffPartRevSpecInst(String turnOffPartRevSpecInst) {
        this.turnOffPartRevSpecInst = turnOffPartRevSpecInst;
    }

    public String getSubstPartRevSpecInst() {
        return substPartRevSpecInst;
    }

    public void setSubstPartRevSpecInst(String substPartRevSpecInst) {
        this.substPartRevSpecInst = substPartRevSpecInst;
    }

    public String getPrvntDevApprIncompWoRoute() {
        return prvntDevApprIncompWoRoute;
    }

    public void setPrvntDevApprIncompWoRoute(String prvntDevApprIncompWoRoute) {
        this.prvntDevApprIncompWoRoute = prvntDevApprIncompWoRoute;
    }

    public String getEvalLlLotCodeAsWo() {
        return evalLlLotCodeAsWo;
    }

    public void setEvalLlLotCodeAsWo(String evalLlLotCodeAsWo) {
        this.evalLlLotCodeAsWo = evalLlLotCodeAsWo;
    }

    public String getAlwDvaprSerialAccept() {
        return alwDvaprSerialAccept;
    }

    public void setAlwDvaprSerialAccept(String alwDvaprSerialAccept) {
        this.alwDvaprSerialAccept = alwDvaprSerialAccept;
    }

    public String getEvlNonroutSpcFailAsExcept() {
        return evlNonroutSpcFailAsExcept;
    }

    public void setEvlNonroutSpcFailAsExcept(String evlNonroutSpcFailAsExcept) {
        this.evlNonroutSpcFailAsExcept = evlNonroutSpcFailAsExcept;
    }

    public String getPvtDvaprSerialNoAcptRidis() {
        return pvtDvaprSerialNoAcptRidis;
    }

    public void setPvtDvaprSerialNoAcptRidis(String pvtDvaprSerialNoAcptRidis) {
        this.pvtDvaprSerialNoAcptRidis = pvtDvaprSerialNoAcptRidis;
    }

    public String getPvtDvaprSerialNoAcptIpdis() {
        return pvtDvaprSerialNoAcptIpdis;
    }

    public void setPvtDvaprSerialNoAcptIpdis(String pvtDvaprSerialNoAcptIpdis) {
        this.pvtDvaprSerialNoAcptIpdis = pvtDvaprSerialNoAcptIpdis;
    }

    public String getShowAllNonUniqTraceByRi() {
        return showAllNonUniqTraceByRi;
    }

    public void setShowAllNonUniqTraceByRi(String showAllNonUniqTraceByRi) {
        this.showAllNonUniqTraceByRi = showAllNonUniqTraceByRi;
    }

    public String getShowAllNonUniqTraceByIp() {
        return showAllNonUniqTraceByIp;
    }

    public void setShowAllNonUniqTraceByIp(String showAllNonUniqTraceByIp) {
        this.showAllNonUniqTraceByIp = showAllNonUniqTraceByIp;
    }

    public String getShowSerialSntestInspFail() {
        return showSerialSntestInspFail;
    }

    public void setShowSerialSntestInspFail(String showSerialSntestInspFail) {
        this.showSerialSntestInspFail = showSerialSntestInspFail;
    }

    public String getIsActive() {
        return isActive;
    }

    public void setIsActive(String isActive) {
        this.isActive = isActive;
    }

    public String getCommentsText() {
        return commentsText;
    }

    public void setCommentsText(String commentsText) {
        this.commentsText = commentsText;
    }

    public String getIsCommentRevised() {
        return isCommentRevised;
    }

    public void setIsCommentRevised(String isCommentRevised) {
        this.isCommentRevised = isCommentRevised;
    }

    public String getShelfLifeExpireValidate() {
        return shelfLifeExpireValidate;
    }

    public void setShelfLifeExpireValidate(String shelfLifeExpireValidate) {
        this.shelfLifeExpireValidate = shelfLifeExpireValidate;
    }

    public String getShelfLifeWipExpireValidate() {
        return shelfLifeWipExpireValidate;
    }

    public void setShelfLifeWipExpireValidate(String shelfLifeWipExpireValidate) {
        this.shelfLifeWipExpireValidate = shelfLifeWipExpireValidate;
    }

    public String getNotifyTemplate() {
        return notifyTemplate;
    }

    public void setNotifyTemplate(String notifyTemplate) {
        this.notifyTemplate = notifyTemplate;
    }

    public String getIntervalWarningTemplate() {
        return intervalWarningTemplate;
    }

    public void setIntervalWarningTemplate(String intervalWarningTemplate) {
        this.intervalWarningTemplate = intervalWarningTemplate;
    }

    public String getIncludeWoTravelerInGenealogy() {
        return includeWoTravelerInGenealogy;
    }

    public void setIncludeWoTravelerInGenealogy(String includeWoTravelerInGenealogy) {
        this.includeWoTravelerInGenealogy = includeWoTravelerInGenealogy;
    }


    public Clob getTraceReportConfig() {
        return traceReportConfig;
    }

    public void setTraceReportConfig(Clob traceReportConfig) throws SQLException {
        this.traceReportConfig = traceReportConfig;
        this.traceReportConfigString = clobToString(traceReportConfig);
    }

    public String getTraceReportConfigString() {
        return traceReportConfigString;
    }

    public void setTraceReportConfigString(String traceReportConfigString) throws SQLException {
        this.traceReportConfig = stringToClob(traceReportConfigString);
        this.traceReportConfigString = traceReportConfigString;
    }

    public String getEvalWoCompFailAsExcept() {
        return evalWoCompFailAsExcept;
    }

    public void setEvalWoCompFailAsExcept(String evalWoCompFailAsExcept) {
        this.evalWoCompFailAsExcept = evalWoCompFailAsExcept;
    }

    public Clob stringToClob(String str) throws SQLException {
        Clob clobObject = null;
        if (str != null) {
            clobObject = new javax.sql.rowset.serial.SerialClob(str.toCharArray());
        }
        return clobObject;
    }

    public String clobToString(Clob clobObject) throws SQLException {
        String str = "";
        if (clobObject != null) {
            str = clobObject.getSubString(1, (int) clobObject.length());
        }
        return str;
    }

    @Override
    public String toString() {
        return "SnSetupDTO{" +
                "snSetupPk=" + snSetupPk +
                ", snsetupSn=" + snsetupSn +
                ", revisionDate=" + revisionDate +
                ", revisedBy='" + revisedBy + '\'' +
                ", snValidate='" + snValidate + '\'' +
                ", pnValidate='" + pnValidate + '\'' +
                ", woValidate='" + woValidate + '\'' +
                ", defectValidate='" + defectValidate + '\'' +
                ", cnfgUSnValidate='" + cnfgUSnValidate + '\'' +
                ", cnfgLSnValidate='" + cnfgLSnValidate + '\'' +
                ", RNmbrValidate='" + RNmbrValidate + '\'' +
                ", componentValidate='" + componentValidate + '\'' +
                ", supplierValidate='" + supplierValidate + '\'' +
                ", custSnValidate='" + custSnValidate + '\'' +
                ", snPrefix='" + snPrefix + '\'' +
                ", snUniqueOrSnPn='" + snUniqueOrSnPn + '\'' +
                ", csnUniqOrSnPn='" + csnUniqOrSnPn + '\'' +
                ", dfltWaveOpCode='" + dfltWaveOpCode + '\'' +
                ", dfltLabelOpCode='" + dfltLabelOpCode + '\'' +
                ", dfltStockOpCode='" + dfltStockOpCode + '\'' +
                ", dfltScrapOpCode='" + dfltScrapOpCode + '\'' +
                ", dfltReAsgnOpcde='" + dfltReAsgnOpcde + '\'' +
                ", skipDefectNoPF='" + skipDefectNoPF + '\'' +
                ", usingNcTrace='" + usingNcTrace + '\'' +
                ", updtNxtRtedOpcd='" + updtNxtRtedOpcd + '\'' +
                ", updtQueTimeHrs='" + updtQueTimeHrs + '\'' +
                ", updtWoStatus='" + updtWoStatus + '\'' +
                ", reqCnfmDfctInfo='" + reqCnfmDfctInfo + '\'' +
                ", snGtrThanWoQty='" + snGtrThanWoQty + '\'' +
                ", firstShiftStart='" + firstShiftStart + '\'' +
                ", firstShiftEnd='" + firstShiftEnd + '\'' +
                ", secondShiftStart='" + secondShiftStart + '\'' +
                ", secondShiftEnd='" + secondShiftEnd + '\'' +
                ", thirdShiftStart='" + thirdShiftStart + '\'' +
                ", thirdShiftEnd='" + thirdShiftEnd + '\'' +
                ", snEnterOrSnAss='" + snEnterOrSnAss + '\'' +
                ", employeeValidate='" + employeeValidate + '\'' +
                ", licensedUsers=" + licensedUsers +
                ", operationValidate='" + operationValidate + '\'' +
                ", allowDupLl='" + allowDupLl + '\'' +
                ", setRetstReinspct='" + setRetstReinspct + '\'' +
                ", alwRetstReinspct='" + alwRetstReinspct + '\'' +
                ", dfltEssOpCode='" + dfltEssOpCode + '\'' +
                ", checkPartRev='" + checkPartRev + '\'' +
                ", dfltUnAsgnOpcde='" + dfltUnAsgnOpcde + '\'' +
                ", useSnFromRi='" + useSnFromRi + '\'' +
                ", lockPartRev='" + lockPartRev + '\'' +
                ", revFromBomRecv='" + revFromBomRecv + '\'' +
                ", businessUnit='" + businessUnit + '\'' +
                ", lockUlConfgCmnt='" + lockUlConfgCmnt + '\'' +
                ", substPartRev='" + substPartRev + '\'' +
                ", usingSpecInstructions='" + usingSpecInstructions + '\'' +
                ", invokeTraceControl='" + invokeTraceControl + '\'' +
                ", invokeTraceControlDevice='" + invokeTraceControlDevice + '\'' +
                ", clearAllTiFields='" + clearAllTiFields + '\'' +
                ", commentsMtsn=" + commentsMtsn +
                ", attachmentGrp=" + attachmentGrp +
                ", receiverValidate='" + receiverValidate + '\'' +
                ", dateCodeValidate='" + dateCodeValidate + '\'' +
                ", lotCodeValidate='" + lotCodeValidate + '\'' +
                ", substPartNumber='" + substPartNumber + '\'' +
                ", useOperationToDefectRel='" + useOperationToDefectRel + '\'' +
                ", workCenterValidate='" + workCenterValidate + '\'' +
                ", allowDateCodeEntry='" + allowDateCodeEntry + '\'' +
                ", disableCompDetails='" + disableCompDetails + '\'' +
                ", suppressNonTraceItems='" + suppressNonTraceItems + '\'' +
                ", incrementBomRevisionTrace='" + incrementBomRevisionTrace + '\'' +
                ", updateBomFromItemMaster='" + updateBomFromItemMaster + '\'' +
                ", validateConfigAfterChange='" + validateConfigAfterChange + '\'' +
                ", allowCommentWithZeroDefect='" + allowCommentWithZeroDefect + '\'' +
                ", promptTestInspPrint='" + promptTestInspPrint + '\'' +
                ", heatCodeValidate='" + heatCodeValidate + '\'' +
                ", traceCodeValidate='" + traceCodeValidate + '\'' +
                ", activateTraceItemConfig='" + activateTraceItemConfig + '\'' +
                ", allowMultipleTiEntry='" + allowMultipleTiEntry + '\'' +
                ", enableConfigUpdate='" + enableConfigUpdate + '\'' +
                ", useEffDateToCreateConfig='" + useEffDateToCreateConfig + '\'' +
                ", woConfigEffDate='" + woConfigEffDate + '\'' +
                ", useRefdesigCompFromBom='" + useRefdesigCompFromBom + '\'' +
                ", lowerWorkOrderValidate='" + lowerWorkOrderValidate + '\'' +
                ", defaultAllowRevDiffValue='" + defaultAllowRevDiffValue + '\'' +
                ", substWorkOrder='" + substWorkOrder + '\'' +
                ", moveOpcodeAfterPart='" + moveOpcodeAfterPart + '\'' +
                ", updateOpcodeInConfigChain='" + updateOpcodeInConfigChain + '\'' +
                ", filterOpcodeFindForm='" + filterOpcodeFindForm + '\'' +
                ", updateConfigFromBom='" + updateConfigFromBom + '\'' +
                ", autoCreateConfiguration='" + autoCreateConfiguration + '\'' +
                ", allowPhantomSnAssign='" + allowPhantomSnAssign + '\'' +
                ", defaultOpcodeConfig='" + defaultOpcodeConfig + '\'' +
                ", activateRevDiffCheck='" + activateRevDiffCheck + '\'' +
                ", ignoreTraceByUid='" + ignoreTraceByUid + '\'' +
                ", validateLowerLevelComplete='" + validateLowerLevelComplete + '\'' +
                ", enableLowerQaConfirm='" + enableLowerQaConfirm + '\'' +
                ", useAllRevsWhenUsingBom='" + useAllRevsWhenUsingBom + '\'' +
                ", useDevHistRecsOnly='" + useDevHistRecsOnly + '\'' +
                ", gageValidate='" + gageValidate + '\'' +
                ", toolNumbersEntered='" + toolNumbersEntered + '\'' +
                ", requireGotoUsesSnpn='" + requireGotoUsesSnpn + '\'' +
                ", removeFailChainChildRecs='" + removeFailChainChildRecs + '\'' +
                ", lockOpcodeOnFailChain='" + lockOpcodeOnFailChain + '\'' +
                ", warnIfRetestInsp='" + warnIfRetestInsp + '\'' +
                ", lowerRevFromBomRecv='" + lowerRevFromBomRecv + '\'' +
                ", forceCompDetailsByDefect='" + forceCompDetailsByDefect + '\'' +
                ", componentSnValidate='" + componentSnValidate + '\'' +
                ", componentHeatValidate='" + componentHeatValidate + '\'' +
                ", componentDateValidate='" + componentDateValidate + '\'' +
                ", componentLotValidate='" + componentLotValidate + '\'' +
                ", componentTraceValidate='" + componentTraceValidate + '\'' +
                ", componentRefDesigValidate='" + componentRefDesigValidate + '\'' +
                ", validatePhantomNextAssembly='" + validatePhantomNextAssembly + '\'' +
                ", deviceApprSkillLevel='" + deviceApprSkillLevel + '\'' +
                ", showAllNcViewConfig='" + showAllNcViewConfig + '\'' +
                ", allowDevApprOpenNc='" + allowDevApprOpenNc + '\'' +
                ", allowSuppressExtParts='" + allowSuppressExtParts + '\'' +
                ", showItemMasterPartRev='" + showItemMasterPartRev + '\'' +
                ", showInspectionPartRev='" + showInspectionPartRev + '\'' +
                ", showWoInfoOnInspection='" + showWoInfoOnInspection + '\'' +
                ", useAltOpDeviceApproval='" + useAltOpDeviceApproval + '\'' +
                ", contractValidate='" + contractValidate + '\'' +
                ", lockContractFld='" + lockContractFld + '\'' +
                ", projectValidate='" + projectValidate + '\'' +
                ", lockProjectFld='" + lockProjectFld + '\'' +
                ", requireStepOrder='" + requireStepOrder + '\'' +
                ", requireStepOrderSub='" + requireStepOrderSub + '\'' +
                ", turnOffPartRevSpecInst='" + turnOffPartRevSpecInst + '\'' +
                ", substPartRevSpecInst='" + substPartRevSpecInst + '\'' +
                ", prvntDevApprIncompWoRoute='" + prvntDevApprIncompWoRoute + '\'' +
                ", evalLlLotCodeAsWo='" + evalLlLotCodeAsWo + '\'' +
                ", alwDvaprSerialAccept='" + alwDvaprSerialAccept + '\'' +
                ", evlNonroutSpcFailAsExcept='" + evlNonroutSpcFailAsExcept + '\'' +
                ", pvtDvaprSerialNoAcptRidis='" + pvtDvaprSerialNoAcptRidis + '\'' +
                ", pvtDvaprSerialNoAcptIpdis='" + pvtDvaprSerialNoAcptIpdis + '\'' +
                ", showAllNonUniqTraceByRi='" + showAllNonUniqTraceByRi + '\'' +
                ", showAllNonUniqTraceByIp='" + showAllNonUniqTraceByIp + '\'' +
                ", showSerialSntestInspFail='" + showSerialSntestInspFail + '\'' +
                ", inventoryItemNumberValidate='" + inventoryItemNumberValidate + '\'' +
                ", shelfLifeExpireValidate='" + shelfLifeExpireValidate + '\'' +
                ", shelfLifeWipExpireValidate='" + shelfLifeWipExpireValidate + '\'' +
                ", enableLowerTraceConfEmail='" + enableLowerTraceConfEmail + '\'' +
                ", notifyTemplate='" + notifyTemplate + '\'' +
                ", intervalWarningTemplate='" + intervalWarningTemplate + '\'' +
                ", isActive='" + isActive + '\'' +
                ", commentsText='" + commentsText + '\'' +
                ", isCommentRevised='" + isCommentRevised + '\'' +
                '}';
    }
}
