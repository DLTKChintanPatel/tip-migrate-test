// LINT_TAG 37EB0A3AA621C0057F5BE2E2ACC25B53F5049EF16D8B6D447F76553A5AAFC364
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author Paul
 */
public class NcTypeExtDTO {

    private Long ncTypePk;
    private String typeCode;
    private Long typeRev;
    private String typeDesc;
    private Long typeOrder;
    private String typeAdmin;
    private Long typePrePopup;
    private Long typeDisPopup;
    private Long typePurchPopup;
    private String purchPopupScreen;
    private Long typeClsPopup;//10
    private Long typeCaPopup;
    private String typeQePre;
    private String typeQeDis;
    private String typeQeAppr;
    private String typeSrClass;
    private String dfltApprGrpWpd;
    private String activatePre;
    private String activateNca;
    private String activateDis;
    private String activateApp;//20
    private String activateCls;
    private String activateSpr;
    private String dfltApprGrpWcl;
    private String typeSrRate;
    private String typeSpecTitle;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date revDate;
    private String whoModified;
    private String pnValidate;
    private String rNmbrValidate;
    private String contractValidate;//30
    private String projectValidate;
    private String priorityValidate;
    private String snValidate;
    private String wcValidate;
    private String woValidate;
    private String lockProjectFld;
    private String lockContractFld;
    private String lockPriorityFld;
    private String lockDateCreFld;
    private String lockBuyerFld;//40
    private String lockProgramFld;
    private String lockPnFldSpr;
    private String lockPnFldGen;
    private String lockPoFld;
    private String lockSupplierFld;
    private String lockWorkCntrFld;
    private String alwVdFromPre;
    private String alwVdFromSpr;
    private String alwVdFromCca;
    private String alwVdFromDis;//50
    private String alwVdFromApp;
    private String alwVdFromWcl;
    private String alwVdFromCls;
    private String fillCcSpr;
    private String fillDisSpr;
    private String fillCcWpd;
    private String fillDisWpd;
    private Long historyDuration;
    private String dfltSupvr;
    private String forceCcPre;//60
    private String forceDisPre;
    private String verifyLIC;
    private String dfltApprGrpWca;
    private String ncrGenrateDflt;
    private String pventClsWOpnCa;
    private String moveCcaToCls;
    private String whoAssignBy;
    private String pcAsPlanCode;
    private String ncShowCcDesc;
    private String ncShowCaDesc;//70
    private String ncShowDisDesc;
    private String usingCaTrace;
    private String alwRvrsFromCls;
    private String factryCdValidate;
    private String alwVdFromNew;
    private String childDocType;
    private String fillDefNew;
    private String fillDisNew;
    private String fillCcNew;
    private String fillDefWpd;//80
    private String fillDefSpr;
    private String fillCcWca;
    private String fillCaWca;
    private String fillCcWd;
    private String fillDisWd;
    private String lockNcLotQty;
    private String multiSnCls;
    private String autoProcessCls;
    private String restrictCls;
    private String dfltApprGrpWd;//90
    private String rvrsCmntPrmpt;
    private String useCcToTypeRel;
    private String useFactoryToDef;
    private String frcCmpltPrePop;
    private String frcCmpltCaPop;
    private String frcCmpltDisPop;
    private String frcCmpltClsPop;
    private String forceDefectQty;
    private String frcCmpltNewPop;
    private Long typeIdnPopup;//100
    private String frcCmpltIdnPop;
    private String frcDsplyIdnPop;
    private String frcDsplyPrePop;
    private String frcDsplyCaPop;
    private String frcDsplyDisPop;
    private String frcDsplyClsPop;
    private String useFctryStdDsp;
    private String mfgValidate;
    private String lockMfgFld;
    private Integer escNotifyNew;//110
    private Integer escOverdueNew;
    private Integer escNotifySpr;
    private Integer escOverdueSpr;
    private Integer escNotifyWca;
    private Integer escOverdueWca;
    private Integer escNotifyWpd;
    private Integer escOverdueWpd;
    private Integer escNotifyWd;
    private Integer escOverdueWd;
    private Integer escNotifyWa;//120
    private Integer escOverdueWa;
    private Integer escNotifyWcl;
    private Integer escOverdueWcl;
    private String reasCmntPrmpt;
    private String operValidate;
    private String lockOperFld;
    private String ncShowDefDesc;
    private String lockPlannerFld;
    private String appliesToAm;
    private String appliesToCa;//130
    private String appliesToGt;
    private String appliesToIp;
    private String appliesToNc;
    private String appliesToRi;
    private String appliesToSn;
    private String appliesToSpc;
    private String programValidate;
    private String printIdnPop;
    private String printPrePop;
    private String printCaPop;//140
    private String printDisPop;
    private String printClsPop;
    private String printPurPop;
    private String printLabels;
    private String processValidate;
    private String lockProcessFld;
    private String useDefToTypRel;
    private String useDisToTypRel;
    private String useSerialFromSn;
    private String locationValidate;//150
    private String lockLocationFld;
    private String businessUnit;
    private String allowZeroSplit;
    private String useDefectLocRel;
    private String fillDefLocNew;
    private String fillDefLocWpd;
    private String fillDefLocSpr;
    private String defLocValidate;
    private String lockDefLocFld;
    private String dispPnValidate;//160
    private String lockDispPnFld;
    private String forceNcSummary;
    private String appliesToCh;
    private String srUseNcTypeStatus;
    private String srCauseCodeUsedFromTab;
    private String customerNumberValidate;
    private String lockCustomerNumber;
    private String resetEscIfReassign;
    private String appliesToMultipleNc;
    private String useContractToLocation;//170
    private String useContractToProgram;
    private String appliesToMassProcess;
    private String appliesToMassReverse;
    private String appliesToExternal;
    private String autoAssignAuthorSpr;
    private String autoAssignAuthorWca;
    private String autoAssignAuthorWpd;
    private String autoAssignAuthorWd;
    private String autoAssignAuthorWa;
    private String autoAssignAuthorWcl;//180
    private String alwChargeSupplierCauseCode;
    private String buyerValidate;
    private String plannerValidate;
    private String drawingNumValidate;
    private String drawingRevValidate;
    private String lotNumValidate;
    private String enditemSnValidate;
    private String supplierPartValidate;
    private String forceSerialUse;
    private String unlockWoFromSn;//190
    private String editDefectOnCreateTab;
    private String editCauseOnCreateTab;
    private String editDispOnCreateTab;
    private String editCauseOnCauseTab;
    private String editCauseDescOnCauseTab;
    private String editCauseOnDispTab;
    private String editDispOnDispTab;
    private String editDispInstOnDispTab;
    private Long commentsMtsn;
    private Long attachmentGrp;//200
    private String forceCompletedRouteSteps;
    private String lockDueDate;
    private String useFactoryToOperation;
    private String editSupplierWoReverse;
    private String useTypeToCaTypeRel;
    private String editNcDescOnCreateTab;
    private String forceProcessPre;
    private String fillPcNew;
    private String fillPcWpd;
    private String fillPcSpr;//210
    private String editProcessOnCreateTab;
    private String forceCostOfQuality;
    private String poNumberValidate;
    private String lockPoLineFld;
    private String notifyPriorSnPnUsage;
    private String dfltSupvrCc;
    private String dfltApprGrpWcaCc;
    private String dfltApprGrpWpdCc;
    private String dfltApprGrpWdCc;
    private String dfltApprGrpWclCc;//220
    private String enablePartCostEvaluation;
    private String requireScrapCaAtStatus;
    private String pieceCostUsed;
    private BigDecimal partCost;
    private String appliesToSampling;
    private String appliesToPs;
    private String validateFracasIdentifier;
    private String useProjectToProgram;
    private String mustEnterNonconformDesc;
    private String editPopupWoReverseId;//230
    private String editPopupWoReverseWpd;
    private String editPopupWoReverseWca;
    private String editPopupWoReverseWd;
    private String editNcPriorityWoReverse;
    private String editCaOnCauseTab;
    private String editCaDescOnCauseTab;
    private String autoAssignBuyerSpr;
    private String autoAssignBuyerWca;
    private String autoAssignBuyerWpd;
    private String autoAssignBuyerWd;//240
    private String autoAssignBuyerWa;
    private String autoAssignBuyerWcl;
    private String autoAssignPlannerSpr;
    private String autoAssignPlannerWca;
    private String autoAssignPlannerWpd;
    private String autoAssignPlannerWd;
    private String autoAssignPlannerWa;
    private String autoAssignPlannerWcl;
    private String allowCaAssociation;
    private String editFactoryWoReverse;//250
    private String allowConfigUpdateRr;
    private String allowConfigUpdateNew;
    private String allowConfigUpdateWd;
    private String allowConfigUpdateWcl;
    private String allowPopupPrinting;
    private String lockSiteCode;
    private String editProcessCodeWoReverse;
    private String activateTaskPlanningDis;
    private String siteCodeValidate;
    private String heatCodeValidate;//260
    private String traceCodeValidate;
    private String custNcNumberValidate;
    private String failureChainValidate;
    private String refDocValidate;
    private String appliesToDm;
    private String forceReassignComment;
    private String forceReverseComment;
    private String forceLotCode;
    private String forcePartRevision;
    private String allowPortalViewWoCause;//270
    private String useDefaultIdent;
    private String partCriticalityValidate;
    private String lockPartCriticality;
    private String useProcessToDefect;
    private String reqTaskActionDueDate;
    private String statusForTaskEmail;
    private String sendTaskEmailAssigned;
    private String sendTaskEmailApproved;
    private String sendTaskEmailPrior;
    private Integer taskEscNotify;//280
    private Integer taskEscOverdue;
    private String mustEnterClosureComment;
    private String classKNcType;
    private String mustEnterTaskResults;
    private String partFamilyValidate;
    private String useRefdesigCompFromBom;
    private String lockWorkSupervisorFld;
    private String workSupervisorValidate;
    private String promptForTraceability;
    private String excessiveReworkNcType;//290
    private String excessiveDeliddingNcType;
    private String forceInspectQty;
    private String preventDispUseIfRework;
    private String physicalAccountability;
    private String prevCloseNotCheckedIn;
    private String allowConfigUpdateWo;
    private String manPartNumValidate;
    private String productGroupValidate;
    private String productSubGroupValidate;
    private String autofillNcdescWithSummary;//300
    private String autoAssignTaskplanWcl;
    private String allowMultipleWorkOrders;
    private String allowMultipleReceivers;
    private String useProgramToProject;
    private String assignAuthorAfterTaskplan;
    private String mslLevelValidate;
    private String unitOfMeasureValidate;
    private String salesOrdNumValidate;
    private String salesOrdLineNumValidate;
    private String notifyAuthorWhenCls;//310
    private String forceReferenceDoc;
    private String forceDrawingNum;
    private String forceDrawingRev;
    private String forceMatchingPart;
    private String autoCloseAfterTaskPlan;
    private String activateGtFieldSection;
    private String gageValidate;
    private String lockGageCode;
    private String forceReferenceDesig;
    private String requireRefDesig;
    private String editProgramCodeWoReverse;//320
    private String restrictTaskComplete;
    private String reqAssignBeforeComplete;
    private String applyTaskPlanToEntireNc;
    private String applyWclComntToEntireNc;
    private String invokeTraceControl;
    private String activateMultiWoSnInt;
    private String adjustNcQtyToWoQty;
    private String autoAllocateWoSn;
    private String activateMultiRecTraceInt;
    private String adjustNcQtyToRiQty;//330
    private String autoAllocateRiSnTrace;
    private String activateParallelEmails;
    private String bypassStatusWa;
    private String consolidateTaskPlan;
    private String allowMultiIpPopulate;
    private String manageNcApprovedDevice;
    private String editDefectLocOnCreateTab;
    private String autoAllocateSnAtWcl;
    private String stepOrderValidate;
    private String stepOrderSubValidate;//340
    private String mustEnterInvestigation;
    private String editInvestOnCreateTab;
    private String editInvestOnDispTab;
    private String editLocationCodeWoReverse;
    private String enableApprovalRelation;
    private String enableNcHold;
    private String activateOutboundWorkflow;
    private String activateDispositionManager;
    private String dfltDispMngDispCode;
    private String dispSnValidate;//350;
    private String lockDispSnFld;
    private String dispRefDesigValidate;
    private String subtierSupplierValidate;
    private String validateRouting;
    private String requireStepOrder;
    private String requireStepOrderSub;
    private String filterOpcodeFindForm;
    private String splitNcWithTaskPlan;
    private String binLocationValidate;
    private String suppressMrpDispUpdates;//360
    private String validateOnSubassyAppliesTo;
    private String editDateDueWoReverse;
    private String editReportableOnDispTab;
    private String useLocationFactoryRel;
    private String useLocationWorkCenterRel;
    private String customerNameValidate;
    private String lockCustomerName;
    // ext only fields
    private String lockCommodity;
    private String lockPnRevFldGen;
    private String commodityValidate;
    private String endusePartModelValidate;
    private String lockPartFam;
    private String poValidate;
    private String gtCommRefValidate;
    private String lockProdGroup;
    private String lockProdSubgroup;
    private String lockNcReleaseNum;
    private String ncReleaseValidate;
    private String lockStepOrder;
    private String lockSubstepOrder;
    private String lockNcEndItemSn;
    private String forceDefectLoc;
    private String notiTempltWarnUser;
    private String notiTempltEscalation;
    private String notiTempltAssigned;
    private String notiTempltApproved;
    private String notiTempltTaskCompleted;
    private String useEmailForNc;
    private String useEmailForApproved;
    private String useEmailForTaskCompleted;
    private String notiTempltReassigned;
    private String appliesToSfeIp;
    private String appliesToSfeSn;
    private String appliesToShopFloor;
    private BigDecimal autoCloseBelowExtendedCost;
    private String editCustomerWoReverse;
    private String discrepancyDesc;
    private String dispositionDesc;
    private String editOwnerWoReverse;
    private String validateResponsibleUser;
    private String dfltCustomerReportableVal;
    private String forceCustNcNum;
    private String forceSalesOrderNum;
    private String forceSalesOrderLineNum;
    private String forceEndItemSn;
    private String reqApprRejectReason;
    private String reqApprRejectComment;

    //Non DB Field
    private String isCommentRevised;
    private String isAttachmentModified;
    private String commentText;
    private String ownerValidate;

    private String validateAssignedToDueDateWd;

    private String validateAssignedToDueDateWcl;

    private String requireCommentOnDateExtended;


    public NcTypeExtDTO() {
    }

    public String getOwnerValidate() {
        return ownerValidate;
    }

    public void setOwnerValidate(String ownerValidate) {
        this.ownerValidate = ownerValidate;
    }

    public Long getNcTypePk() {
        return ncTypePk;
    }

    public void setNcTypePk(Long ncTypePk) {
        this.ncTypePk = ncTypePk;
    }

    public String getTypeCode() {
        return typeCode;
    }

    public void setTypeCode(String typeCode) {
        this.typeCode = typeCode;
    }

    public Long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(Long typeRev) {
        this.typeRev = typeRev;
    }

    public String getTypeDesc() {
        return typeDesc;
    }

    public void setTypeDesc(String typeDesc) {
        this.typeDesc = typeDesc;
    }

    public Long getTypeOrder() {
        return typeOrder;
    }

    public void setTypeOrder(Long typeOrder) {
        this.typeOrder = typeOrder;
    }

    public String getTypeAdmin() {
        return typeAdmin;
    }

    public void setTypeAdmin(String typeAdmin) {
        this.typeAdmin = typeAdmin;
    }

    public Long getTypePrePopup() {
        return typePrePopup;
    }

    public void setTypePrePopup(Long typePrePopup) {
        this.typePrePopup = typePrePopup;
    }

    public Long getTypeDisPopup() {
        return typeDisPopup;
    }

    public void setTypeDisPopup(Long typeDisPopup) {
        this.typeDisPopup = typeDisPopup;
    }

    public Long getTypePurchPopup() {
        return typePurchPopup;
    }

    public void setTypePurchPopup(Long typePurchPopup) {
        this.typePurchPopup = typePurchPopup;
    }

    public String getPurchPopupScreen() {
        return purchPopupScreen;
    }

    public void setPurchPopupScreen(String purchPopupScreen) {
        this.purchPopupScreen = purchPopupScreen;
    }

    public Long getTypeClsPopup() {
        return typeClsPopup;
    }

    public void setTypeClsPopup(Long typeClsPopup) {
        this.typeClsPopup = typeClsPopup;
    }

    public Long getTypeCaPopup() {
        return typeCaPopup;
    }

    public void setTypeCaPopup(Long typeCaPopup) {
        this.typeCaPopup = typeCaPopup;
    }

    public String getTypeQePre() {
        return typeQePre;
    }

    public void setTypeQePre(String typeQePre) {
        this.typeQePre = typeQePre;
    }

    public String getTypeQeDis() {
        return typeQeDis;
    }

    public void setTypeQeDis(String typeQeDis) {
        this.typeQeDis = typeQeDis;
    }

    public String getTypeQeAppr() {
        return typeQeAppr;
    }

    public void setTypeQeAppr(String typeQeAppr) {
        this.typeQeAppr = typeQeAppr;
    }

    public String getTypeSrClass() {
        return typeSrClass;
    }

    public void setTypeSrClass(String typeSrClass) {
        this.typeSrClass = typeSrClass;
    }

    public String getDfltApprGrpWpd() {
        return dfltApprGrpWpd;
    }

    public void setDfltApprGrpWpd(String dfltApprGrpWpd) {
        this.dfltApprGrpWpd = dfltApprGrpWpd;
    }

    public String getActivatePre() {
        return activatePre;
    }

    public void setActivatePre(String activatePre) {
        this.activatePre = activatePre;
    }

    public String getActivateNca() {
        return activateNca;
    }

    public void setActivateNca(String activateNca) {
        this.activateNca = activateNca;
    }

    public String getActivateDis() {
        return activateDis;
    }

    public void setActivateDis(String activateDis) {
        this.activateDis = activateDis;
    }

    public String getActivateApp() {
        return activateApp;
    }

    public void setActivateApp(String activateApp) {
        this.activateApp = activateApp;
    }

    public String getActivateCls() {
        return activateCls;
    }

    public void setActivateCls(String activateCls) {
        this.activateCls = activateCls;
    }

    public String getActivateSpr() {
        return activateSpr;
    }

    public void setActivateSpr(String activateSpr) {
        this.activateSpr = activateSpr;
    }

    public String getDfltApprGrpWcl() {
        return dfltApprGrpWcl;
    }

    public void setDfltApprGrpWcl(String dfltApprGrpWcl) {
        this.dfltApprGrpWcl = dfltApprGrpWcl;
    }

    public String getTypeSrRate() {
        return typeSrRate;
    }

    public void setTypeSrRate(String typeSrRate) {
        this.typeSrRate = typeSrRate;
    }

    public String getTypeSpecTitle() {
        return typeSpecTitle;
    }

    public void setTypeSpecTitle(String typeSpecTitle) {
        this.typeSpecTitle = typeSpecTitle;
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

    public String getPnValidate() {
        return pnValidate;
    }

    public void setPnValidate(String pnValidate) {
        this.pnValidate = pnValidate;
    }

    public String getrNmbrValidate() {
        return rNmbrValidate;
    }

    public void setrNmbrValidate(String rNmbrValidate) {
        this.rNmbrValidate = rNmbrValidate;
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

    public String getPriorityValidate() {
        return priorityValidate;
    }

    public void setPriorityValidate(String priorityValidate) {
        this.priorityValidate = priorityValidate;
    }

    public String getSnValidate() {
        return snValidate;
    }

    public void setSnValidate(String snValidate) {
        this.snValidate = snValidate;
    }

    public String getWcValidate() {
        return wcValidate;
    }

    public void setWcValidate(String wcValidate) {
        this.wcValidate = wcValidate;
    }

    public String getWoValidate() {
        return woValidate;
    }

    public void setWoValidate(String woValidate) {
        this.woValidate = woValidate;
    }

    public String getLockProjectFld() {
        return lockProjectFld;
    }

    public void setLockProjectFld(String lockProjectFld) {
        this.lockProjectFld = lockProjectFld;
    }

    public String getLockContractFld() {
        return lockContractFld;
    }

    public void setLockContractFld(String lockContractFld) {
        this.lockContractFld = lockContractFld;
    }

    public String getLockPriorityFld() {
        return lockPriorityFld;
    }

    public void setLockPriorityFld(String lockPriorityFld) {
        this.lockPriorityFld = lockPriorityFld;
    }

    public String getLockDateCreFld() {
        return lockDateCreFld;
    }

    public void setLockDateCreFld(String lockDateCreFld) {
        this.lockDateCreFld = lockDateCreFld;
    }

    public String getLockBuyerFld() {
        return lockBuyerFld;
    }

    public void setLockBuyerFld(String lockBuyerFld) {
        this.lockBuyerFld = lockBuyerFld;
    }

    public String getLockProgramFld() {
        return lockProgramFld;
    }

    public void setLockProgramFld(String lockProgramFld) {
        this.lockProgramFld = lockProgramFld;
    }

    public String getLockPnFldSpr() {
        return lockPnFldSpr;
    }

    public void setLockPnFldSpr(String lockPnFldSpr) {
        this.lockPnFldSpr = lockPnFldSpr;
    }

    public String getLockPnFldGen() {
        return lockPnFldGen;
    }

    public void setLockPnFldGen(String lockPnFldGen) {
        this.lockPnFldGen = lockPnFldGen;
    }

    public String getLockPoFld() {
        return lockPoFld;
    }

    public void setLockPoFld(String lockPoFld) {
        this.lockPoFld = lockPoFld;
    }

    public String getLockSupplierFld() {
        return lockSupplierFld;
    }

    public void setLockSupplierFld(String lockSupplierFld) {
        this.lockSupplierFld = lockSupplierFld;
    }

    public String getLockWorkCntrFld() {
        return lockWorkCntrFld;
    }

    public void setLockWorkCntrFld(String lockWorkCntrFld) {
        this.lockWorkCntrFld = lockWorkCntrFld;
    }

    public String getAlwVdFromPre() {
        return alwVdFromPre;
    }

    public void setAlwVdFromPre(String alwVdFromPre) {
        this.alwVdFromPre = alwVdFromPre;
    }

    public String getAlwVdFromSpr() {
        return alwVdFromSpr;
    }

    public void setAlwVdFromSpr(String alwVdFromSpr) {
        this.alwVdFromSpr = alwVdFromSpr;
    }

    public String getAlwVdFromCca() {
        return alwVdFromCca;
    }

    public void setAlwVdFromCca(String alwVdFromCca) {
        this.alwVdFromCca = alwVdFromCca;
    }

    public String getAlwVdFromDis() {
        return alwVdFromDis;
    }

    public void setAlwVdFromDis(String alwVdFromDis) {
        this.alwVdFromDis = alwVdFromDis;
    }

    public String getAlwVdFromApp() {
        return alwVdFromApp;
    }

    public void setAlwVdFromApp(String alwVdFromApp) {
        this.alwVdFromApp = alwVdFromApp;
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

    public String getFillCcSpr() {
        return fillCcSpr;
    }

    public void setFillCcSpr(String fillCcSpr) {
        this.fillCcSpr = fillCcSpr;
    }

    public String getFillDisSpr() {
        return fillDisSpr;
    }

    public void setFillDisSpr(String fillDisSpr) {
        this.fillDisSpr = fillDisSpr;
    }

    public String getFillCcWpd() {
        return fillCcWpd;
    }

    public void setFillCcWpd(String fillCcWpd) {
        this.fillCcWpd = fillCcWpd;
    }

    public String getFillDisWpd() {
        return fillDisWpd;
    }

    public void setFillDisWpd(String fillDisWpd) {
        this.fillDisWpd = fillDisWpd;
    }

    public Long getHistoryDuration() {
        return historyDuration;
    }

    public void setHistoryDuration(Long historyDuration) {
        this.historyDuration = historyDuration;
    }

    public String getDfltSupvr() {
        return dfltSupvr;
    }

    public void setDfltSupvr(String dfltSupvr) {
        this.dfltSupvr = dfltSupvr;
    }

    public String getForceCcPre() {
        return forceCcPre;
    }

    public void setForceCcPre(String forceCcPre) {
        this.forceCcPre = forceCcPre;
    }

    public String getForceDisPre() {
        return forceDisPre;
    }

    public void setForceDisPre(String forceDisPre) {
        this.forceDisPre = forceDisPre;
    }

    public String getVerifyLIC() {
        return verifyLIC;
    }

    public void setVerifyLIC(String verifyLIC) {
        this.verifyLIC = verifyLIC;
    }

    public String getDfltApprGrpWca() {
        return dfltApprGrpWca;
    }

    public void setDfltApprGrpWca(String dfltApprGrpWca) {
        this.dfltApprGrpWca = dfltApprGrpWca;
    }

    public String getNcrGenrateDflt() {
        return ncrGenrateDflt;
    }

    public void setNcrGenrateDflt(String ncrGenrateDflt) {
        this.ncrGenrateDflt = ncrGenrateDflt;
    }

    public String getPventClsWOpnCa() {
        return pventClsWOpnCa;
    }

    public void setPventClsWOpnCa(String pventClsWOpnCa) {
        this.pventClsWOpnCa = pventClsWOpnCa;
    }

    public String getMoveCcaToCls() {
        return moveCcaToCls;
    }

    public void setMoveCcaToCls(String moveCcaToCls) {
        this.moveCcaToCls = moveCcaToCls;
    }

    public String getWhoAssignBy() {
        return whoAssignBy;
    }

    public void setWhoAssignBy(String whoAssignBy) {
        this.whoAssignBy = whoAssignBy;
    }

    public String getPcAsPlanCode() {
        return pcAsPlanCode;
    }

    public void setPcAsPlanCode(String pcAsPlanCode) {
        this.pcAsPlanCode = pcAsPlanCode;
    }

    public String getNcShowCcDesc() {
        return ncShowCcDesc;
    }

    public void setNcShowCcDesc(String ncShowCcDesc) {
        this.ncShowCcDesc = ncShowCcDesc;
    }

    public String getNcShowCaDesc() {
        return ncShowCaDesc;
    }

    public void setNcShowCaDesc(String ncShowCaDesc) {
        this.ncShowCaDesc = ncShowCaDesc;
    }

    public String getNcShowDisDesc() {
        return ncShowDisDesc;
    }

    public void setNcShowDisDesc(String ncShowDisDesc) {
        this.ncShowDisDesc = ncShowDisDesc;
    }

    public String getUsingCaTrace() {
        return usingCaTrace;
    }

    public void setUsingCaTrace(String usingCaTrace) {
        this.usingCaTrace = usingCaTrace;
    }

    public String getAlwRvrsFromCls() {
        return alwRvrsFromCls;
    }

    public void setAlwRvrsFromCls(String alwRvrsFromCls) {
        this.alwRvrsFromCls = alwRvrsFromCls;
    }

    public String getFactryCdValidate() {
        return factryCdValidate;
    }

    public void setFactryCdValidate(String factryCdValidate) {
        this.factryCdValidate = factryCdValidate;
    }

    public String getAlwVdFromNew() {
        return alwVdFromNew;
    }

    public void setAlwVdFromNew(String alwVdFromNew) {
        this.alwVdFromNew = alwVdFromNew;
    }

    public String getChildDocType() {
        return childDocType;
    }

    public void setChildDocType(String childDocType) {
        this.childDocType = childDocType;
    }

    public String getFillDefNew() {
        return fillDefNew;
    }

    public void setFillDefNew(String fillDefNew) {
        this.fillDefNew = fillDefNew;
    }

    public String getFillDisNew() {
        return fillDisNew;
    }

    public void setFillDisNew(String fillDisNew) {
        this.fillDisNew = fillDisNew;
    }

    public String getFillCcNew() {
        return fillCcNew;
    }

    public void setFillCcNew(String fillCcNew) {
        this.fillCcNew = fillCcNew;
    }

    public String getFillDefWpd() {
        return fillDefWpd;
    }

    public void setFillDefWpd(String fillDefWpd) {
        this.fillDefWpd = fillDefWpd;
    }

    public String getFillDefSpr() {
        return fillDefSpr;
    }

    public void setFillDefSpr(String fillDefSpr) {
        this.fillDefSpr = fillDefSpr;
    }

    public String getFillCcWca() {
        return fillCcWca;
    }

    public void setFillCcWca(String fillCcWca) {
        this.fillCcWca = fillCcWca;
    }

    public String getFillCaWca() {
        return fillCaWca;
    }

    public void setFillCaWca(String fillCaWca) {
        this.fillCaWca = fillCaWca;
    }

    public String getFillCcWd() {
        return fillCcWd;
    }

    public void setFillCcWd(String fillCcWd) {
        this.fillCcWd = fillCcWd;
    }

    public String getFillDisWd() {
        return fillDisWd;
    }

    public void setFillDisWd(String fillDisWd) {
        this.fillDisWd = fillDisWd;
    }

    public String getLockNcLotQty() {
        return lockNcLotQty;
    }

    public void setLockNcLotQty(String lockNcLotQty) {
        this.lockNcLotQty = lockNcLotQty;
    }

    public String getMultiSnCls() {
        return multiSnCls;
    }

    public void setMultiSnCls(String multiSnCls) {
        this.multiSnCls = multiSnCls;
    }

    public String getAutoProcessCls() {
        return autoProcessCls;
    }

    public void setAutoProcessCls(String autoProcessCls) {
        this.autoProcessCls = autoProcessCls;
    }

    public String getRestrictCls() {
        return restrictCls;
    }

    public void setRestrictCls(String restrictCls) {
        this.restrictCls = restrictCls;
    }

    public String getDfltApprGrpWd() {
        return dfltApprGrpWd;
    }

    public void setDfltApprGrpWd(String dfltApprGrpWd) {
        this.dfltApprGrpWd = dfltApprGrpWd;
    }

    public String getRvrsCmntPrmpt() {
        return rvrsCmntPrmpt;
    }

    public void setRvrsCmntPrmpt(String rvrsCmntPrmpt) {
        this.rvrsCmntPrmpt = rvrsCmntPrmpt;
    }

    public String getUseCcToTypeRel() {
        return useCcToTypeRel;
    }

    public void setUseCcToTypeRel(String useCcToTypeRel) {
        this.useCcToTypeRel = useCcToTypeRel;
    }

    public String getUseFactoryToDef() {
        return useFactoryToDef;
    }

    public void setUseFactoryToDef(String useFactoryToDef) {
        this.useFactoryToDef = useFactoryToDef;
    }

    public String getFrcCmpltPrePop() {
        return frcCmpltPrePop;
    }

    public void setFrcCmpltPrePop(String frcCmpltPrePop) {
        this.frcCmpltPrePop = frcCmpltPrePop;
    }

    public String getFrcCmpltCaPop() {
        return frcCmpltCaPop;
    }

    public void setFrcCmpltCaPop(String frcCmpltCaPop) {
        this.frcCmpltCaPop = frcCmpltCaPop;
    }

    public String getFrcCmpltDisPop() {
        return frcCmpltDisPop;
    }

    public void setFrcCmpltDisPop(String frcCmpltDisPop) {
        this.frcCmpltDisPop = frcCmpltDisPop;
    }

    public String getFrcCmpltClsPop() {
        return frcCmpltClsPop;
    }

    public void setFrcCmpltClsPop(String frcCmpltClsPop) {
        this.frcCmpltClsPop = frcCmpltClsPop;
    }

    public String getForceDefectQty() {
        return forceDefectQty;
    }

    public void setForceDefectQty(String forceDefectQty) {
        this.forceDefectQty = forceDefectQty;
    }

    public String getFrcCmpltNewPop() {
        return frcCmpltNewPop;
    }

    public void setFrcCmpltNewPop(String frcCmpltNewPop) {
        this.frcCmpltNewPop = frcCmpltNewPop;
    }

    public Long getTypeIdnPopup() {
        return typeIdnPopup;
    }

    public void setTypeIdnPopup(Long typeIdnPopup) {
        this.typeIdnPopup = typeIdnPopup;
    }

    public String getFrcCmpltIdnPop() {
        return frcCmpltIdnPop;
    }

    public void setFrcCmpltIdnPop(String frcCmpltIdnPop) {
        this.frcCmpltIdnPop = frcCmpltIdnPop;
    }

    public String getFrcDsplyIdnPop() {
        return frcDsplyIdnPop;
    }

    public void setFrcDsplyIdnPop(String frcDsplyIdnPop) {
        this.frcDsplyIdnPop = frcDsplyIdnPop;
    }

    public String getFrcDsplyPrePop() {
        return frcDsplyPrePop;
    }

    public void setFrcDsplyPrePop(String frcDsplyPrePop) {
        this.frcDsplyPrePop = frcDsplyPrePop;
    }

    public String getFrcDsplyCaPop() {
        return frcDsplyCaPop;
    }

    public void setFrcDsplyCaPop(String frcDsplyCaPop) {
        this.frcDsplyCaPop = frcDsplyCaPop;
    }

    public String getFrcDsplyDisPop() {
        return frcDsplyDisPop;
    }

    public void setFrcDsplyDisPop(String frcDsplyDisPop) {
        this.frcDsplyDisPop = frcDsplyDisPop;
    }

    public String getFrcDsplyClsPop() {
        return frcDsplyClsPop;
    }

    public void setFrcDsplyClsPop(String frcDsplyClsPop) {
        this.frcDsplyClsPop = frcDsplyClsPop;
    }

    public String getUseFctryStdDsp() {
        return useFctryStdDsp;
    }

    public void setUseFctryStdDsp(String useFctryStdDsp) {
        this.useFctryStdDsp = useFctryStdDsp;
    }

    public String getMfgValidate() {
        return mfgValidate;
    }

    public void setMfgValidate(String mfgValidate) {
        this.mfgValidate = mfgValidate;
    }

    public String getLockMfgFld() {
        return lockMfgFld;
    }

    public void setLockMfgFld(String lockMfgFld) {
        this.lockMfgFld = lockMfgFld;
    }

    public Integer getEscNotifyNew() {
        return escNotifyNew;
    }

    public void setEscNotifyNew(Integer escNotifyNew) {
        this.escNotifyNew = escNotifyNew;
    }

    public Integer getEscOverdueNew() {
        return escOverdueNew;
    }

    public void setEscOverdueNew(Integer escOverdueNew) {
        this.escOverdueNew = escOverdueNew;
    }

    public Integer getEscNotifySpr() {
        return escNotifySpr;
    }

    public void setEscNotifySpr(Integer escNotifySpr) {
        this.escNotifySpr = escNotifySpr;
    }

    public Integer getEscOverdueSpr() {
        return escOverdueSpr;
    }

    public void setEscOverdueSpr(Integer escOverdueSpr) {
        this.escOverdueSpr = escOverdueSpr;
    }

    public Integer getEscNotifyWca() {
        return escNotifyWca;
    }

    public void setEscNotifyWca(Integer escNotifyWca) {
        this.escNotifyWca = escNotifyWca;
    }

    public Integer getEscOverdueWca() {
        return escOverdueWca;
    }

    public void setEscOverdueWca(Integer escOverdueWca) {
        this.escOverdueWca = escOverdueWca;
    }

    public Integer getEscNotifyWpd() {
        return escNotifyWpd;
    }

    public void setEscNotifyWpd(Integer escNotifyWpd) {
        this.escNotifyWpd = escNotifyWpd;
    }

    public Integer getEscOverdueWpd() {
        return escOverdueWpd;
    }

    public void setEscOverdueWpd(Integer escOverdueWpd) {
        this.escOverdueWpd = escOverdueWpd;
    }

    public Integer getEscNotifyWd() {
        return escNotifyWd;
    }

    public void setEscNotifyWd(Integer escNotifyWd) {
        this.escNotifyWd = escNotifyWd;
    }

    public Integer getEscOverdueWd() {
        return escOverdueWd;
    }

    public void setEscOverdueWd(Integer escOverdueWd) {
        this.escOverdueWd = escOverdueWd;
    }

    public Integer getEscNotifyWa() {
        return escNotifyWa;
    }

    public void setEscNotifyWa(Integer escNotifyWa) {
        this.escNotifyWa = escNotifyWa;
    }

    public Integer getEscOverdueWa() {
        return escOverdueWa;
    }

    public void setEscOverdueWa(Integer escOverdueWa) {
        this.escOverdueWa = escOverdueWa;
    }

    public Integer getEscNotifyWcl() {
        return escNotifyWcl;
    }

    public void setEscNotifyWcl(Integer escNotifyWcl) {
        this.escNotifyWcl = escNotifyWcl;
    }

    public Integer getEscOverdueWcl() {
        return escOverdueWcl;
    }

    public void setEscOverdueWcl(Integer escOverdueWcl) {
        this.escOverdueWcl = escOverdueWcl;
    }

    public String getReasCmntPrmpt() {
        return reasCmntPrmpt;
    }

    public void setReasCmntPrmpt(String reasCmntPrmpt) {
        this.reasCmntPrmpt = reasCmntPrmpt;
    }

    public String getOperValidate() {
        return operValidate;
    }

    public void setOperValidate(String operValidate) {
        this.operValidate = operValidate;
    }

    public String getLockOperFld() {
        return lockOperFld;
    }

    public void setLockOperFld(String lockOperFld) {
        this.lockOperFld = lockOperFld;
    }

    public String getNcShowDefDesc() {
        return ncShowDefDesc;
    }

    public void setNcShowDefDesc(String ncShowDefDesc) {
        this.ncShowDefDesc = ncShowDefDesc;
    }

    public String getLockPlannerFld() {
        return lockPlannerFld;
    }

    public void setLockPlannerFld(String lockPlannerFld) {
        this.lockPlannerFld = lockPlannerFld;
    }

    public String getAppliesToAm() {
        return appliesToAm;
    }

    public void setAppliesToAm(String appliesToAm) {
        this.appliesToAm = appliesToAm;
    }

    public String getAppliesToCa() {
        return appliesToCa;
    }

    public void setAppliesToCa(String appliesToCa) {
        this.appliesToCa = appliesToCa;
    }

    public String getAppliesToGt() {
        return appliesToGt;
    }

    public void setAppliesToGt(String appliesToGt) {
        this.appliesToGt = appliesToGt;
    }

    public String getAppliesToIp() {
        return appliesToIp;
    }

    public void setAppliesToIp(String appliesToIp) {
        this.appliesToIp = appliesToIp;
    }

    public String getAppliesToNc() {
        return appliesToNc;
    }

    public void setAppliesToNc(String appliesToNc) {
        this.appliesToNc = appliesToNc;
    }

    public String getAppliesToRi() {
        return appliesToRi;
    }

    public void setAppliesToRi(String appliesToRi) {
        this.appliesToRi = appliesToRi;
    }

    public String getAppliesToSn() {
        return appliesToSn;
    }

    public void setAppliesToSn(String appliesToSn) {
        this.appliesToSn = appliesToSn;
    }

    public String getAppliesToSpc() {
        return appliesToSpc;
    }

    public void setAppliesToSpc(String appliesToSpc) {
        this.appliesToSpc = appliesToSpc;
    }

    public String getProgramValidate() {
        return programValidate;
    }

    public void setProgramValidate(String programValidate) {
        this.programValidate = programValidate;
    }

    public String getPrintIdnPop() {
        return printIdnPop;
    }

    public void setPrintIdnPop(String printIdnPop) {
        this.printIdnPop = printIdnPop;
    }

    public String getPrintPrePop() {
        return printPrePop;
    }

    public void setPrintPrePop(String printPrePop) {
        this.printPrePop = printPrePop;
    }

    public String getPrintCaPop() {
        return printCaPop;
    }

    public void setPrintCaPop(String printCaPop) {
        this.printCaPop = printCaPop;
    }

    public String getPrintDisPop() {
        return printDisPop;
    }

    public void setPrintDisPop(String printDisPop) {
        this.printDisPop = printDisPop;
    }

    public String getPrintClsPop() {
        return printClsPop;
    }

    public void setPrintClsPop(String printClsPop) {
        this.printClsPop = printClsPop;
    }

    public String getPrintPurPop() {
        return printPurPop;
    }

    public void setPrintPurPop(String printPurPop) {
        this.printPurPop = printPurPop;
    }

    public String getPrintLabels() {
        return printLabels;
    }

    public void setPrintLabels(String printLabels) {
        this.printLabels = printLabels;
    }

    public String getProcessValidate() {
        return processValidate;
    }

    public void setProcessValidate(String processValidate) {
        this.processValidate = processValidate;
    }

    public String getLockProcessFld() {
        return lockProcessFld;
    }

    public void setLockProcessFld(String lockProcessFld) {
        this.lockProcessFld = lockProcessFld;
    }

    public String getUseDefToTypRel() {
        return useDefToTypRel;
    }

    public void setUseDefToTypRel(String useDefToTypRel) {
        this.useDefToTypRel = useDefToTypRel;
    }

    public String getUseDisToTypRel() {
        return useDisToTypRel;
    }

    public void setUseDisToTypRel(String useDisToTypRel) {
        this.useDisToTypRel = useDisToTypRel;
    }

    public String getUseSerialFromSn() {
        return useSerialFromSn;
    }

    public void setUseSerialFromSn(String useSerialFromSn) {
        this.useSerialFromSn = useSerialFromSn;
    }

    public String getLocationValidate() {
        return locationValidate;
    }

    public void setLocationValidate(String locationValidate) {
        this.locationValidate = locationValidate;
    }

    public String getLockLocationFld() {
        return lockLocationFld;
    }

    public void setLockLocationFld(String lockLocationFld) {
        this.lockLocationFld = lockLocationFld;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAllowZeroSplit() {
        return allowZeroSplit;
    }

    public void setAllowZeroSplit(String allowZeroSplit) {
        this.allowZeroSplit = allowZeroSplit;
    }

    public String getUseDefectLocRel() {
        return useDefectLocRel;
    }

    public void setUseDefectLocRel(String useDefectLocRel) {
        this.useDefectLocRel = useDefectLocRel;
    }

    public String getFillDefLocNew() {
        return fillDefLocNew;
    }

    public void setFillDefLocNew(String fillDefLocNew) {
        this.fillDefLocNew = fillDefLocNew;
    }

    public String getFillDefLocWpd() {
        return fillDefLocWpd;
    }

    public void setFillDefLocWpd(String fillDefLocWpd) {
        this.fillDefLocWpd = fillDefLocWpd;
    }

    public String getFillDefLocSpr() {
        return fillDefLocSpr;
    }

    public void setFillDefLocSpr(String fillDefLocSpr) {
        this.fillDefLocSpr = fillDefLocSpr;
    }

    public String getDefLocValidate() {
        return defLocValidate;
    }

    public void setDefLocValidate(String defLocValidate) {
        this.defLocValidate = defLocValidate;
    }

    public String getLockDefLocFld() {
        return lockDefLocFld;
    }

    public void setLockDefLocFld(String lockDefLocFld) {
        this.lockDefLocFld = lockDefLocFld;
    }

    public String getDispPnValidate() {
        return dispPnValidate;
    }

    public void setDispPnValidate(String dispPnValidate) {
        this.dispPnValidate = dispPnValidate;
    }

    public String getLockDispPnFld() {
        return lockDispPnFld;
    }

    public void setLockDispPnFld(String lockDispPnFld) {
        this.lockDispPnFld = lockDispPnFld;
    }

    public String getForceNcSummary() {
        return forceNcSummary;
    }

    public void setForceNcSummary(String forceNcSummary) {
        this.forceNcSummary = forceNcSummary;
    }

    public String getAppliesToCh() {
        return appliesToCh;
    }

    public void setAppliesToCh(String appliesToCh) {
        this.appliesToCh = appliesToCh;
    }

    public String getSrUseNcTypeStatus() {
        return srUseNcTypeStatus;
    }

    public void setSrUseNcTypeStatus(String srUseNcTypeStatus) {
        this.srUseNcTypeStatus = srUseNcTypeStatus;
    }

    public String getSrCauseCodeUsedFromTab() {
        return srCauseCodeUsedFromTab;
    }

    public void setSrCauseCodeUsedFromTab(String srCauseCodeUsedFromTab) {
        this.srCauseCodeUsedFromTab = srCauseCodeUsedFromTab;
    }

    public String getCustomerNumberValidate() {
        return customerNumberValidate;
    }

    public void setCustomerNumberValidate(String customerNumberValidate) {
        this.customerNumberValidate = customerNumberValidate;
    }

    public String getLockCustomerNumber() {
        return lockCustomerNumber;
    }

    public void setLockCustomerNumber(String lockCustomerNumber) {
        this.lockCustomerNumber = lockCustomerNumber;
    }

    public String getResetEscIfReassign() {
        return resetEscIfReassign;
    }

    public void setResetEscIfReassign(String resetEscIfReassign) {
        this.resetEscIfReassign = resetEscIfReassign;
    }

    public String getAppliesToMultipleNc() {
        return appliesToMultipleNc;
    }

    public void setAppliesToMultipleNc(String appliesToMultipleNc) {
        this.appliesToMultipleNc = appliesToMultipleNc;
    }

    public String getUseContractToLocation() {
        return useContractToLocation;
    }

    public void setUseContractToLocation(String useContractToLocation) {
        this.useContractToLocation = useContractToLocation;
    }

    public String getUseContractToProgram() {
        return useContractToProgram;
    }

    public void setUseContractToProgram(String useContractToProgram) {
        this.useContractToProgram = useContractToProgram;
    }

    public String getAppliesToMassProcess() {
        return appliesToMassProcess;
    }

    public void setAppliesToMassProcess(String appliesToMassProcess) {
        this.appliesToMassProcess = appliesToMassProcess;
    }

    public String getAppliesToMassReverse() {
        return appliesToMassReverse;
    }

    public void setAppliesToMassReverse(String appliesToMassReverse) {
        this.appliesToMassReverse = appliesToMassReverse;
    }

    public String getAppliesToExternal() {
        return appliesToExternal;
    }

    public void setAppliesToExternal(String appliesToExternal) {
        this.appliesToExternal = appliesToExternal;
    }

    public String getAutoAssignAuthorSpr() {
        return autoAssignAuthorSpr;
    }

    public void setAutoAssignAuthorSpr(String autoAssignAuthorSpr) {
        this.autoAssignAuthorSpr = autoAssignAuthorSpr;
    }

    public String getAutoAssignAuthorWca() {
        return autoAssignAuthorWca;
    }

    public void setAutoAssignAuthorWca(String autoAssignAuthorWca) {
        this.autoAssignAuthorWca = autoAssignAuthorWca;
    }

    public String getAutoAssignAuthorWpd() {
        return autoAssignAuthorWpd;
    }

    public void setAutoAssignAuthorWpd(String autoAssignAuthorWpd) {
        this.autoAssignAuthorWpd = autoAssignAuthorWpd;
    }

    public String getAutoAssignAuthorWd() {
        return autoAssignAuthorWd;
    }

    public void setAutoAssignAuthorWd(String autoAssignAuthorWd) {
        this.autoAssignAuthorWd = autoAssignAuthorWd;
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

    public String getAlwChargeSupplierCauseCode() {
        return alwChargeSupplierCauseCode;
    }

    public void setAlwChargeSupplierCauseCode(String alwChargeSupplierCauseCode) {
        this.alwChargeSupplierCauseCode = alwChargeSupplierCauseCode;
    }

    public String getBuyerValidate() {
        return buyerValidate;
    }

    public void setBuyerValidate(String buyerValidate) {
        this.buyerValidate = buyerValidate;
    }

    public String getPlannerValidate() {
        return plannerValidate;
    }

    public void setPlannerValidate(String plannerValidate) {
        this.plannerValidate = plannerValidate;
    }

    public String getDrawingNumValidate() {
        return drawingNumValidate;
    }

    public void setDrawingNumValidate(String drawingNumValidate) {
        this.drawingNumValidate = drawingNumValidate;
    }

    public String getDrawingRevValidate() {
        return drawingRevValidate;
    }

    public void setDrawingRevValidate(String drawingRevValidate) {
        this.drawingRevValidate = drawingRevValidate;
    }

    public String getLotNumValidate() {
        return lotNumValidate;
    }

    public void setLotNumValidate(String lotNumValidate) {
        this.lotNumValidate = lotNumValidate;
    }

    public String getEnditemSnValidate() {
        return enditemSnValidate;
    }

    public void setEnditemSnValidate(String enditemSnValidate) {
        this.enditemSnValidate = enditemSnValidate;
    }

    public String getSupplierPartValidate() {
        return supplierPartValidate;
    }

    public void setSupplierPartValidate(String supplierPartValidate) {
        this.supplierPartValidate = supplierPartValidate;
    }

    public String getForceSerialUse() {
        return forceSerialUse;
    }

    public void setForceSerialUse(String forceSerialUse) {
        this.forceSerialUse = forceSerialUse;
    }

    public String getUnlockWoFromSn() {
        return unlockWoFromSn;
    }

    public void setUnlockWoFromSn(String unlockWoFromSn) {
        this.unlockWoFromSn = unlockWoFromSn;
    }

    public String getEditDefectOnCreateTab() {
        return editDefectOnCreateTab;
    }

    public void setEditDefectOnCreateTab(String editDefectOnCreateTab) {
        this.editDefectOnCreateTab = editDefectOnCreateTab;
    }

    public String getEditCauseOnCreateTab() {
        return editCauseOnCreateTab;
    }

    public void setEditCauseOnCreateTab(String editCauseOnCreateTab) {
        this.editCauseOnCreateTab = editCauseOnCreateTab;
    }

    public String getEditDispOnCreateTab() {
        return editDispOnCreateTab;
    }

    public void setEditDispOnCreateTab(String editDispOnCreateTab) {
        this.editDispOnCreateTab = editDispOnCreateTab;
    }

    public String getEditCauseOnCauseTab() {
        return editCauseOnCauseTab;
    }

    public void setEditCauseOnCauseTab(String editCauseOnCauseTab) {
        this.editCauseOnCauseTab = editCauseOnCauseTab;
    }

    public String getEditCauseDescOnCauseTab() {
        return editCauseDescOnCauseTab;
    }

    public void setEditCauseDescOnCauseTab(String editCauseDescOnCauseTab) {
        this.editCauseDescOnCauseTab = editCauseDescOnCauseTab;
    }

    public String getEditCauseOnDispTab() {
        return editCauseOnDispTab;
    }

    public void setEditCauseOnDispTab(String editCauseOnDispTab) {
        this.editCauseOnDispTab = editCauseOnDispTab;
    }

    public String getEditDispOnDispTab() {
        return editDispOnDispTab;
    }

    public void setEditDispOnDispTab(String editDispOnDispTab) {
        this.editDispOnDispTab = editDispOnDispTab;
    }

    public String getEditDispInstOnDispTab() {
        return editDispInstOnDispTab;
    }

    public void setEditDispInstOnDispTab(String editDispInstOnDispTab) {
        this.editDispInstOnDispTab = editDispInstOnDispTab;
    }

    public Long getCommentsMtsn() {
        return commentsMtsn;
    }

    public void setCommentsMtsn(Long commentsMtsn) {
        this.commentsMtsn = commentsMtsn;
    }

    public Long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(Long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getForceCompletedRouteSteps() {
        return forceCompletedRouteSteps;
    }

    public void setForceCompletedRouteSteps(String forceCompletedRouteSteps) {
        this.forceCompletedRouteSteps = forceCompletedRouteSteps;
    }

    public String getLockDueDate() {
        return lockDueDate;
    }

    public void setLockDueDate(String lockDueDate) {
        this.lockDueDate = lockDueDate;
    }

    public String getUseFactoryToOperation() {
        return useFactoryToOperation;
    }

    public void setUseFactoryToOperation(String useFactoryToOperation) {
        this.useFactoryToOperation = useFactoryToOperation;
    }

    public String getEditSupplierWoReverse() {
        return editSupplierWoReverse;
    }

    public void setEditSupplierWoReverse(String editSupplierWoReverse) {
        this.editSupplierWoReverse = editSupplierWoReverse;
    }

    public String getUseTypeToCaTypeRel() {
        return useTypeToCaTypeRel;
    }

    public void setUseTypeToCaTypeRel(String useTypeToCaTypeRel) {
        this.useTypeToCaTypeRel = useTypeToCaTypeRel;
    }

    public String getEditNcDescOnCreateTab() {
        return editNcDescOnCreateTab;
    }

    public void setEditNcDescOnCreateTab(String editNcDescOnCreateTab) {
        this.editNcDescOnCreateTab = editNcDescOnCreateTab;
    }

    public String getForceProcessPre() {
        return forceProcessPre;
    }

    public void setForceProcessPre(String forceProcessPre) {
        this.forceProcessPre = forceProcessPre;
    }

    public String getFillPcNew() {
        return fillPcNew;
    }

    public void setFillPcNew(String fillPcNew) {
        this.fillPcNew = fillPcNew;
    }

    public String getFillPcWpd() {
        return fillPcWpd;
    }

    public void setFillPcWpd(String fillPcWpd) {
        this.fillPcWpd = fillPcWpd;
    }

    public String getFillPcSpr() {
        return fillPcSpr;
    }

    public void setFillPcSpr(String fillPcSpr) {
        this.fillPcSpr = fillPcSpr;
    }

    public String getEditProcessOnCreateTab() {
        return editProcessOnCreateTab;
    }

    public void setEditProcessOnCreateTab(String editProcessOnCreateTab) {
        this.editProcessOnCreateTab = editProcessOnCreateTab;
    }

    public String getForceCostOfQuality() {
        return forceCostOfQuality;
    }

    public void setForceCostOfQuality(String forceCostOfQuality) {
        this.forceCostOfQuality = forceCostOfQuality;
    }

    public String getPoNumberValidate() {
        return poNumberValidate;
    }

    public void setPoNumberValidate(String poNumberValidate) {
        this.poNumberValidate = poNumberValidate;
    }

    public String getLockPoLineFld() {
        return lockPoLineFld;
    }

    public void setLockPoLineFld(String lockPoLineFld) {
        this.lockPoLineFld = lockPoLineFld;
    }

    public String getNotifyPriorSnPnUsage() {
        return notifyPriorSnPnUsage;
    }

    public void setNotifyPriorSnPnUsage(String notifyPriorSnPnUsage) {
        this.notifyPriorSnPnUsage = notifyPriorSnPnUsage;
    }

    public String getDfltSupvrCc() {
        return dfltSupvrCc;
    }

    public void setDfltSupvrCc(String dfltSupvrCc) {
        this.dfltSupvrCc = dfltSupvrCc;
    }

    public String getDfltApprGrpWcaCc() {
        return dfltApprGrpWcaCc;
    }

    public void setDfltApprGrpWcaCc(String dfltApprGrpWcaCc) {
        this.dfltApprGrpWcaCc = dfltApprGrpWcaCc;
    }

    public String getDfltApprGrpWpdCc() {
        return dfltApprGrpWpdCc;
    }

    public void setDfltApprGrpWpdCc(String dfltApprGrpWpdCc) {
        this.dfltApprGrpWpdCc = dfltApprGrpWpdCc;
    }

    public String getDfltApprGrpWdCc() {
        return dfltApprGrpWdCc;
    }

    public void setDfltApprGrpWdCc(String dfltApprGrpWdCc) {
        this.dfltApprGrpWdCc = dfltApprGrpWdCc;
    }

    public String getDfltApprGrpWclCc() {
        return dfltApprGrpWclCc;
    }

    public void setDfltApprGrpWclCc(String dfltApprGrpWclCc) {
        this.dfltApprGrpWclCc = dfltApprGrpWclCc;
    }

    public String getEnablePartCostEvaluation() {
        return enablePartCostEvaluation;
    }

    public void setEnablePartCostEvaluation(String enablePartCostEvaluation) {
        this.enablePartCostEvaluation = enablePartCostEvaluation;
    }

    public String getRequireScrapCaAtStatus() {
        return requireScrapCaAtStatus;
    }

    public void setRequireScrapCaAtStatus(String requireScrapCaAtStatus) {
        this.requireScrapCaAtStatus = requireScrapCaAtStatus;
    }

    public String getPieceCostUsed() {
        return pieceCostUsed;
    }

    public void setPieceCostUsed(String pieceCostUsed) {
        this.pieceCostUsed = pieceCostUsed;
    }

    public BigDecimal getPartCost() {
        return partCost;
    }

    public void setPartCost(BigDecimal partCost) {
        this.partCost = partCost;
    }

    public String getAppliesToSampling() {
        return appliesToSampling;
    }

    public void setAppliesToSampling(String appliesToSampling) {
        this.appliesToSampling = appliesToSampling;
    }

    public String getAppliesToPs() {
        return appliesToPs;
    }

    public void setAppliesToPs(String appliesToPs) {
        this.appliesToPs = appliesToPs;
    }

    public String getValidateFracasIdentifier() {
        return validateFracasIdentifier;
    }

    public void setValidateFracasIdentifier(String validateFracasIdentifier) {
        this.validateFracasIdentifier = validateFracasIdentifier;
    }

    public String getUseProjectToProgram() {
        return useProjectToProgram;
    }

    public void setUseProjectToProgram(String useProjectToProgram) {
        this.useProjectToProgram = useProjectToProgram;
    }

    public String getMustEnterNonconformDesc() {
        return mustEnterNonconformDesc;
    }

    public void setMustEnterNonconformDesc(String mustEnterNonconformDesc) {
        this.mustEnterNonconformDesc = mustEnterNonconformDesc;
    }

    public String getEditPopupWoReverseId() {
        return editPopupWoReverseId;
    }

    public void setEditPopupWoReverseId(String editPopupWoReverseId) {
        this.editPopupWoReverseId = editPopupWoReverseId;
    }

    public String getEditPopupWoReverseWpd() {
        return editPopupWoReverseWpd;
    }

    public void setEditPopupWoReverseWpd(String editPopupWoReverseWpd) {
        this.editPopupWoReverseWpd = editPopupWoReverseWpd;
    }

    public String getEditPopupWoReverseWca() {
        return editPopupWoReverseWca;
    }

    public void setEditPopupWoReverseWca(String editPopupWoReverseWca) {
        this.editPopupWoReverseWca = editPopupWoReverseWca;
    }

    public String getEditPopupWoReverseWd() {
        return editPopupWoReverseWd;
    }

    public void setEditPopupWoReverseWd(String editPopupWoReverseWd) {
        this.editPopupWoReverseWd = editPopupWoReverseWd;
    }

    public String getEditNcPriorityWoReverse() {
        return editNcPriorityWoReverse;
    }

    public void setEditNcPriorityWoReverse(String editNcPriorityWoReverse) {
        this.editNcPriorityWoReverse = editNcPriorityWoReverse;
    }

    public String getEditCaOnCauseTab() {
        return editCaOnCauseTab;
    }

    public void setEditCaOnCauseTab(String editCaOnCauseTab) {
        this.editCaOnCauseTab = editCaOnCauseTab;
    }

    public String getEditCaDescOnCauseTab() {
        return editCaDescOnCauseTab;
    }

    public void setEditCaDescOnCauseTab(String editCaDescOnCauseTab) {
        this.editCaDescOnCauseTab = editCaDescOnCauseTab;
    }

    public String getAutoAssignBuyerSpr() {
        return autoAssignBuyerSpr;
    }

    public void setAutoAssignBuyerSpr(String autoAssignBuyerSpr) {
        this.autoAssignBuyerSpr = autoAssignBuyerSpr;
    }

    public String getAutoAssignBuyerWca() {
        return autoAssignBuyerWca;
    }

    public void setAutoAssignBuyerWca(String autoAssignBuyerWca) {
        this.autoAssignBuyerWca = autoAssignBuyerWca;
    }

    public String getAutoAssignBuyerWpd() {
        return autoAssignBuyerWpd;
    }

    public void setAutoAssignBuyerWpd(String autoAssignBuyerWpd) {
        this.autoAssignBuyerWpd = autoAssignBuyerWpd;
    }

    public String getAutoAssignBuyerWd() {
        return autoAssignBuyerWd;
    }

    public void setAutoAssignBuyerWd(String autoAssignBuyerWd) {
        this.autoAssignBuyerWd = autoAssignBuyerWd;
    }

    public String getAutoAssignBuyerWa() {
        return autoAssignBuyerWa;
    }

    public void setAutoAssignBuyerWa(String autoAssignBuyerWa) {
        this.autoAssignBuyerWa = autoAssignBuyerWa;
    }

    public String getAutoAssignBuyerWcl() {
        return autoAssignBuyerWcl;
    }

    public void setAutoAssignBuyerWcl(String autoAssignBuyerWcl) {
        this.autoAssignBuyerWcl = autoAssignBuyerWcl;
    }

    public String getAutoAssignPlannerSpr() {
        return autoAssignPlannerSpr;
    }

    public void setAutoAssignPlannerSpr(String autoAssignPlannerSpr) {
        this.autoAssignPlannerSpr = autoAssignPlannerSpr;
    }

    public String getAutoAssignPlannerWca() {
        return autoAssignPlannerWca;
    }

    public void setAutoAssignPlannerWca(String autoAssignPlannerWca) {
        this.autoAssignPlannerWca = autoAssignPlannerWca;
    }

    public String getAutoAssignPlannerWpd() {
        return autoAssignPlannerWpd;
    }

    public void setAutoAssignPlannerWpd(String autoAssignPlannerWpd) {
        this.autoAssignPlannerWpd = autoAssignPlannerWpd;
    }

    public String getAutoAssignPlannerWd() {
        return autoAssignPlannerWd;
    }

    public void setAutoAssignPlannerWd(String autoAssignPlannerWd) {
        this.autoAssignPlannerWd = autoAssignPlannerWd;
    }

    public String getAutoAssignPlannerWa() {
        return autoAssignPlannerWa;
    }

    public void setAutoAssignPlannerWa(String autoAssignPlannerWa) {
        this.autoAssignPlannerWa = autoAssignPlannerWa;
    }

    public String getAutoAssignPlannerWcl() {
        return autoAssignPlannerWcl;
    }

    public void setAutoAssignPlannerWcl(String autoAssignPlannerWcl) {
        this.autoAssignPlannerWcl = autoAssignPlannerWcl;
    }

    public String getAllowCaAssociation() {
        return allowCaAssociation;
    }

    public void setAllowCaAssociation(String allowCaAssociation) {
        this.allowCaAssociation = allowCaAssociation;
    }

    public String getEditFactoryWoReverse() {
        return editFactoryWoReverse;
    }

    public void setEditFactoryWoReverse(String editFactoryWoReverse) {
        this.editFactoryWoReverse = editFactoryWoReverse;
    }

    public String getAllowConfigUpdateRr() {
        return allowConfigUpdateRr;
    }

    public void setAllowConfigUpdateRr(String allowConfigUpdateRr) {
        this.allowConfigUpdateRr = allowConfigUpdateRr;
    }

    public String getAllowConfigUpdateNew() {
        return allowConfigUpdateNew;
    }

    public void setAllowConfigUpdateNew(String allowConfigUpdateNew) {
        this.allowConfigUpdateNew = allowConfigUpdateNew;
    }

    public String getAllowConfigUpdateWd() {
        return allowConfigUpdateWd;
    }

    public void setAllowConfigUpdateWd(String allowConfigUpdateWd) {
        this.allowConfigUpdateWd = allowConfigUpdateWd;
    }

    public String getAllowConfigUpdateWcl() {
        return allowConfigUpdateWcl;
    }

    public void setAllowConfigUpdateWcl(String allowConfigUpdateWcl) {
        this.allowConfigUpdateWcl = allowConfigUpdateWcl;
    }

    public String getAllowPopupPrinting() {
        return allowPopupPrinting;
    }

    public void setAllowPopupPrinting(String allowPopupPrinting) {
        this.allowPopupPrinting = allowPopupPrinting;
    }

    public String getLockSiteCode() {
        return lockSiteCode;
    }

    public void setLockSiteCode(String lockSiteCode) {
        this.lockSiteCode = lockSiteCode;
    }

    public String getEditProcessCodeWoReverse() {
        return editProcessCodeWoReverse;
    }

    public void setEditProcessCodeWoReverse(String editProcessCodeWoReverse) {
        this.editProcessCodeWoReverse = editProcessCodeWoReverse;
    }

    public String getActivateTaskPlanningDis() {
        return activateTaskPlanningDis;
    }

    public void setActivateTaskPlanningDis(String activateTaskPlanningDis) {
        this.activateTaskPlanningDis = activateTaskPlanningDis;
    }

    public String getSiteCodeValidate() {
        return siteCodeValidate;
    }

    public void setSiteCodeValidate(String siteCodeValidate) {
        this.siteCodeValidate = siteCodeValidate;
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

    public String getCustNcNumberValidate() {
        return custNcNumberValidate;
    }

    public void setCustNcNumberValidate(String custNcNumberValidate) {
        this.custNcNumberValidate = custNcNumberValidate;
    }

    public String getFailureChainValidate() {
        return failureChainValidate;
    }

    public void setFailureChainValidate(String failureChainValidate) {
        this.failureChainValidate = failureChainValidate;
    }

    public String getRefDocValidate() {
        return refDocValidate;
    }

    public void setRefDocValidate(String refDocValidate) {
        this.refDocValidate = refDocValidate;
    }

    public String getAppliesToDm() {
        return appliesToDm;
    }

    public void setAppliesToDm(String appliesToDm) {
        this.appliesToDm = appliesToDm;
    }

    public String getForceReassignComment() {
        return forceReassignComment;
    }

    public void setForceReassignComment(String forceReassignComment) {
        this.forceReassignComment = forceReassignComment;
    }

    public String getForceReverseComment() {
        return forceReverseComment;
    }

    public void setForceReverseComment(String forceReverseComment) {
        this.forceReverseComment = forceReverseComment;
    }

    public String getForceLotCode() {
        return forceLotCode;
    }

    public void setForceLotCode(String forceLotCode) {
        this.forceLotCode = forceLotCode;
    }

    public String getForcePartRevision() {
        return forcePartRevision;
    }

    public void setForcePartRevision(String forcePartRevision) {
        this.forcePartRevision = forcePartRevision;
    }

    public String getAllowPortalViewWoCause() {
        return allowPortalViewWoCause;
    }

    public void setAllowPortalViewWoCause(String allowPortalViewWoCause) {
        this.allowPortalViewWoCause = allowPortalViewWoCause;
    }

    public String getUseDefaultIdent() {
        return useDefaultIdent;
    }

    public void setUseDefaultIdent(String useDefaultIdent) {
        this.useDefaultIdent = useDefaultIdent;
    }

    public String getPartCriticalityValidate() {
        return partCriticalityValidate;
    }

    public void setPartCriticalityValidate(String partCriticalityValidate) {
        this.partCriticalityValidate = partCriticalityValidate;
    }

    public String getLockPartCriticality() {
        return lockPartCriticality;
    }

    public void setLockPartCriticality(String lockPartCriticality) {
        this.lockPartCriticality = lockPartCriticality;
    }

    public String getUseProcessToDefect() {
        return useProcessToDefect;
    }

    public void setUseProcessToDefect(String useProcessToDefect) {
        this.useProcessToDefect = useProcessToDefect;
    }

    public String getReqTaskActionDueDate() {
        return reqTaskActionDueDate;
    }

    public void setReqTaskActionDueDate(String reqTaskActionDueDate) {
        this.reqTaskActionDueDate = reqTaskActionDueDate;
    }

    public String getStatusForTaskEmail() {
        return statusForTaskEmail;
    }

    public void setStatusForTaskEmail(String statusForTaskEmail) {
        this.statusForTaskEmail = statusForTaskEmail;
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

    public Integer getTaskEscNotify() {
        return taskEscNotify;
    }

    public void setTaskEscNotify(Integer taskEscNotify) {
        this.taskEscNotify = taskEscNotify;
    }

    public Integer getTaskEscOverdue() {
        return taskEscOverdue;
    }

    public void setTaskEscOverdue(Integer taskEscOverdue) {
        this.taskEscOverdue = taskEscOverdue;
    }

    public String getMustEnterClosureComment() {
        return mustEnterClosureComment;
    }

    public void setMustEnterClosureComment(String mustEnterClosureComment) {
        this.mustEnterClosureComment = mustEnterClosureComment;
    }

    public String getClassKNcType() {
        return classKNcType;
    }

    public void setClassKNcType(String classKNcType) {
        this.classKNcType = classKNcType;
    }

    public String getMustEnterTaskResults() {
        return mustEnterTaskResults;
    }

    public void setMustEnterTaskResults(String mustEnterTaskResults) {
        this.mustEnterTaskResults = mustEnterTaskResults;
    }

    public String getPartFamilyValidate() {
        return partFamilyValidate;
    }

    public void setPartFamilyValidate(String partFamilyValidate) {
        this.partFamilyValidate = partFamilyValidate;
    }

    public String getUseRefdesigCompFromBom() {
        return useRefdesigCompFromBom;
    }

    public void setUseRefdesigCompFromBom(String useRefdesigCompFromBom) {
        this.useRefdesigCompFromBom = useRefdesigCompFromBom;
    }

    public String getLockWorkSupervisorFld() {
        return lockWorkSupervisorFld;
    }

    public void setLockWorkSupervisorFld(String lockWorkSupervisorFld) {
        this.lockWorkSupervisorFld = lockWorkSupervisorFld;
    }

    public String getWorkSupervisorValidate() {
        return workSupervisorValidate;
    }

    public void setWorkSupervisorValidate(String workSupervisorValidate) {
        this.workSupervisorValidate = workSupervisorValidate;
    }

    public String getPromptForTraceability() {
        return promptForTraceability;
    }

    public void setPromptForTraceability(String promptForTraceability) {
        this.promptForTraceability = promptForTraceability;
    }

    public String getExcessiveReworkNcType() {
        return excessiveReworkNcType;
    }

    public void setExcessiveReworkNcType(String excessiveReworkNcType) {
        this.excessiveReworkNcType = excessiveReworkNcType;
    }

    public String getExcessiveDeliddingNcType() {
        return excessiveDeliddingNcType;
    }

    public void setExcessiveDeliddingNcType(String excessiveDeliddingNcType) {
        this.excessiveDeliddingNcType = excessiveDeliddingNcType;
    }

    public String getForceInspectQty() {
        return forceInspectQty;
    }

    public void setForceInspectQty(String forceInspectQty) {
        this.forceInspectQty = forceInspectQty;
    }

    public String getPreventDispUseIfRework() {
        return preventDispUseIfRework;
    }

    public void setPreventDispUseIfRework(String preventDispUseIfRework) {
        this.preventDispUseIfRework = preventDispUseIfRework;
    }

    public String getPhysicalAccountability() {
        return physicalAccountability;
    }

    public void setPhysicalAccountability(String physicalAccountability) {
        this.physicalAccountability = physicalAccountability;
    }

    public String getPrevCloseNotCheckedIn() {
        return prevCloseNotCheckedIn;
    }

    public void setPrevCloseNotCheckedIn(String prevCloseNotCheckedIn) {
        this.prevCloseNotCheckedIn = prevCloseNotCheckedIn;
    }

    public String getAllowConfigUpdateWo() {
        return allowConfigUpdateWo;
    }

    public void setAllowConfigUpdateWo(String allowConfigUpdateWo) {
        this.allowConfigUpdateWo = allowConfigUpdateWo;
    }

    public String getManPartNumValidate() {
        return manPartNumValidate;
    }

    public void setManPartNumValidate(String manPartNumValidate) {
        this.manPartNumValidate = manPartNumValidate;
    }

    public String getProductGroupValidate() {
        return productGroupValidate;
    }

    public void setProductGroupValidate(String productGroupValidate) {
        this.productGroupValidate = productGroupValidate;
    }

    public String getProductSubGroupValidate() {
        return productSubGroupValidate;
    }

    public void setProductSubGroupValidate(String productSubGroupValidate) {
        this.productSubGroupValidate = productSubGroupValidate;
    }

    public String getAutofillNcdescWithSummary() {
        return autofillNcdescWithSummary;
    }

    public void setAutofillNcdescWithSummary(String autofillNcdescWithSummary) {
        this.autofillNcdescWithSummary = autofillNcdescWithSummary;
    }

    public String getAutoAssignTaskplanWcl() {
        return autoAssignTaskplanWcl;
    }

    public void setAutoAssignTaskplanWcl(String autoAssignTaskplanWcl) {
        this.autoAssignTaskplanWcl = autoAssignTaskplanWcl;
    }

    public String getAllowMultipleWorkOrders() {
        return allowMultipleWorkOrders;
    }

    public void setAllowMultipleWorkOrders(String allowMultipleWorkOrders) {
        this.allowMultipleWorkOrders = allowMultipleWorkOrders;
    }

    public String getAllowMultipleReceivers() {
        return allowMultipleReceivers;
    }

    public void setAllowMultipleReceivers(String allowMultipleReceivers) {
        this.allowMultipleReceivers = allowMultipleReceivers;
    }

    public String getUseProgramToProject() {
        return useProgramToProject;
    }

    public void setUseProgramToProject(String useProgramToProject) {
        this.useProgramToProject = useProgramToProject;
    }

    public String getAssignAuthorAfterTaskplan() {
        return assignAuthorAfterTaskplan;
    }

    public void setAssignAuthorAfterTaskplan(String assignAuthorAfterTaskplan) {
        this.assignAuthorAfterTaskplan = assignAuthorAfterTaskplan;
    }

    public String getMslLevelValidate() {
        return mslLevelValidate;
    }

    public void setMslLevelValidate(String mslLevelValidate) {
        this.mslLevelValidate = mslLevelValidate;
    }

    public String getUnitOfMeasureValidate() {
        return unitOfMeasureValidate;
    }

    public void setUnitOfMeasureValidate(String unitOfMeasureValidate) {
        this.unitOfMeasureValidate = unitOfMeasureValidate;
    }

    public String getSalesOrdNumValidate() {
        return salesOrdNumValidate;
    }

    public void setSalesOrdNumValidate(String salesOrdNumValidate) {
        this.salesOrdNumValidate = salesOrdNumValidate;
    }

    public String getSalesOrdLineNumValidate() {
        return salesOrdLineNumValidate;
    }

    public void setSalesOrdLineNumValidate(String salesOrdLineNumValidate) {
        this.salesOrdLineNumValidate = salesOrdLineNumValidate;
    }

    public String getNotifyAuthorWhenCls() {
        return notifyAuthorWhenCls;
    }

    public void setNotifyAuthorWhenCls(String notifyAuthorWhenCls) {
        this.notifyAuthorWhenCls = notifyAuthorWhenCls;
    }

    public String getForceReferenceDoc() {
        return forceReferenceDoc;
    }

    public void setForceReferenceDoc(String forceReferenceDoc) {
        this.forceReferenceDoc = forceReferenceDoc;
    }

    public String getForceDrawingNum() {
        return forceDrawingNum;
    }

    public void setForceDrawingNum(String forceDrawingNum) {
        this.forceDrawingNum = forceDrawingNum;
    }

    public String getForceDrawingRev() {
        return forceDrawingRev;
    }

    public void setForceDrawingRev(String forceDrawingRev) {
        this.forceDrawingRev = forceDrawingRev;
    }

    public String getForceMatchingPart() {
        return forceMatchingPart;
    }

    public void setForceMatchingPart(String forceMatchingPart) {
        this.forceMatchingPart = forceMatchingPart;
    }

    public String getAutoCloseAfterTaskPlan() {
        return autoCloseAfterTaskPlan;
    }

    public void setAutoCloseAfterTaskPlan(String autoCloseAfterTaskPlan) {
        this.autoCloseAfterTaskPlan = autoCloseAfterTaskPlan;
    }

    public String getActivateGtFieldSection() {
        return activateGtFieldSection;
    }

    public void setActivateGtFieldSection(String activateGtFieldSection) {
        this.activateGtFieldSection = activateGtFieldSection;
    }

    public String getGageValidate() {
        return gageValidate;
    }

    public void setGageValidate(String gageValidate) {
        this.gageValidate = gageValidate;
    }

    public String getLockGageCode() {
        return lockGageCode;
    }

    public void setLockGageCode(String lockGageCode) {
        this.lockGageCode = lockGageCode;
    }

    public String getForceReferenceDesig() {
        return forceReferenceDesig;
    }

    public void setForceReferenceDesig(String forceReferenceDesig) {
        this.forceReferenceDesig = forceReferenceDesig;
    }

    public String getRequireRefDesig() {
        return requireRefDesig;
    }

    public void setRequireRefDesig(String requireRefDesig) {
        this.requireRefDesig = requireRefDesig;
    }

    public String getEditProgramCodeWoReverse() {
        return editProgramCodeWoReverse;
    }

    public void setEditProgramCodeWoReverse(String editProgramCodeWoReverse) {
        this.editProgramCodeWoReverse = editProgramCodeWoReverse;
    }

    public String getRestrictTaskComplete() {
        return restrictTaskComplete;
    }

    public void setRestrictTaskComplete(String restrictTaskComplete) {
        this.restrictTaskComplete = restrictTaskComplete;
    }

    public String getReqAssignBeforeComplete() {
        return reqAssignBeforeComplete;
    }

    public void setReqAssignBeforeComplete(String reqAssignBeforeComplete) {
        this.reqAssignBeforeComplete = reqAssignBeforeComplete;
    }

    public String getApplyTaskPlanToEntireNc() {
        return applyTaskPlanToEntireNc;
    }

    public void setApplyTaskPlanToEntireNc(String applyTaskPlanToEntireNc) {
        this.applyTaskPlanToEntireNc = applyTaskPlanToEntireNc;
    }

    public String getApplyWclComntToEntireNc() {
        return applyWclComntToEntireNc;
    }

    public void setApplyWclComntToEntireNc(String applyWclComntToEntireNc) {
        this.applyWclComntToEntireNc = applyWclComntToEntireNc;
    }

    public String getInvokeTraceControl() {
        return invokeTraceControl;
    }

    public void setInvokeTraceControl(String invokeTraceControl) {
        this.invokeTraceControl = invokeTraceControl;
    }

    public String getActivateMultiWoSnInt() {
        return activateMultiWoSnInt;
    }

    public void setActivateMultiWoSnInt(String activateMultiWoSnInt) {
        this.activateMultiWoSnInt = activateMultiWoSnInt;
    }

    public String getAdjustNcQtyToWoQty() {
        return adjustNcQtyToWoQty;
    }

    public void setAdjustNcQtyToWoQty(String adjustNcQtyToWoQty) {
        this.adjustNcQtyToWoQty = adjustNcQtyToWoQty;
    }

    public String getAutoAllocateWoSn() {
        return autoAllocateWoSn;
    }

    public void setAutoAllocateWoSn(String autoAllocateWoSn) {
        this.autoAllocateWoSn = autoAllocateWoSn;
    }

    public String getActivateMultiRecTraceInt() {
        return activateMultiRecTraceInt;
    }

    public void setActivateMultiRecTraceInt(String activateMultiRecTraceInt) {
        this.activateMultiRecTraceInt = activateMultiRecTraceInt;
    }

    public String getAdjustNcQtyToRiQty() {
        return adjustNcQtyToRiQty;
    }

    public void setAdjustNcQtyToRiQty(String adjustNcQtyToRiQty) {
        this.adjustNcQtyToRiQty = adjustNcQtyToRiQty;
    }

    public String getAutoAllocateRiSnTrace() {
        return autoAllocateRiSnTrace;
    }

    public void setAutoAllocateRiSnTrace(String autoAllocateRiSnTrace) {
        this.autoAllocateRiSnTrace = autoAllocateRiSnTrace;
    }

    public String getActivateParallelEmails() {
        return activateParallelEmails;
    }

    public void setActivateParallelEmails(String activateParallelEmails) {
        this.activateParallelEmails = activateParallelEmails;
    }

    public String getBypassStatusWa() {
        return bypassStatusWa;
    }

    public void setBypassStatusWa(String bypassStatusWa) {
        this.bypassStatusWa = bypassStatusWa;
    }

    public String getConsolidateTaskPlan() {
        return consolidateTaskPlan;
    }

    public void setConsolidateTaskPlan(String consolidateTaskPlan) {
        this.consolidateTaskPlan = consolidateTaskPlan;
    }

    public String getAllowMultiIpPopulate() {
        return allowMultiIpPopulate;
    }

    public void setAllowMultiIpPopulate(String allowMultiIpPopulate) {
        this.allowMultiIpPopulate = allowMultiIpPopulate;
    }

    public String getManageNcApprovedDevice() {
        return manageNcApprovedDevice;
    }

    public void setManageNcApprovedDevice(String manageNcApprovedDevice) {
        this.manageNcApprovedDevice = manageNcApprovedDevice;
    }

    public String getEditDefectLocOnCreateTab() {
        return editDefectLocOnCreateTab;
    }

    public void setEditDefectLocOnCreateTab(String editDefectLocOnCreateTab) {
        this.editDefectLocOnCreateTab = editDefectLocOnCreateTab;
    }

    public String getAutoAllocateSnAtWcl() {
        return autoAllocateSnAtWcl;
    }

    public void setAutoAllocateSnAtWcl(String autoAllocateSnAtWcl) {
        this.autoAllocateSnAtWcl = autoAllocateSnAtWcl;
    }

    public String getStepOrderValidate() {
        return stepOrderValidate;
    }

    public void setStepOrderValidate(String stepOrderValidate) {
        this.stepOrderValidate = stepOrderValidate;
    }

    public String getStepOrderSubValidate() {
        return stepOrderSubValidate;
    }

    public void setStepOrderSubValidate(String stepOrderSubValidate) {
        this.stepOrderSubValidate = stepOrderSubValidate;
    }

    public String getMustEnterInvestigation() {
        return mustEnterInvestigation;
    }

    public void setMustEnterInvestigation(String mustEnterInvestigation) {
        this.mustEnterInvestigation = mustEnterInvestigation;
    }

    public String getEditInvestOnCreateTab() {
        return editInvestOnCreateTab;
    }

    public void setEditInvestOnCreateTab(String editInvestOnCreateTab) {
        this.editInvestOnCreateTab = editInvestOnCreateTab;
    }

    public String getEditInvestOnDispTab() {
        return editInvestOnDispTab;
    }

    public void setEditInvestOnDispTab(String editInvestOnDispTab) {
        this.editInvestOnDispTab = editInvestOnDispTab;
    }

    public String getEditLocationCodeWoReverse() {
        return editLocationCodeWoReverse;
    }

    public void setEditLocationCodeWoReverse(String editLocationCodeWoReverse) {
        this.editLocationCodeWoReverse = editLocationCodeWoReverse;
    }

    public String getEnableApprovalRelation() {
        return enableApprovalRelation;
    }

    public void setEnableApprovalRelation(String enableApprovalRelation) {
        this.enableApprovalRelation = enableApprovalRelation;
    }

    public String getEnableNcHold() {
        return enableNcHold;
    }

    public void setEnableNcHold(String enableNcHold) {
        this.enableNcHold = enableNcHold;
    }

    public String getActivateOutboundWorkflow() {
        return activateOutboundWorkflow;
    }

    public void setActivateOutboundWorkflow(String activateOutboundWorkflow) {
        this.activateOutboundWorkflow = activateOutboundWorkflow;
    }

    public String getActivateDispositionManager() {
        return activateDispositionManager;
    }

    public void setActivateDispositionManager(String activateDispositionManager) {
        this.activateDispositionManager = activateDispositionManager;
    }

    public String getDfltDispMngDispCode() {
        return dfltDispMngDispCode;
    }

    public void setDfltDispMngDispCode(String dfltDispMngDispCode) {
        this.dfltDispMngDispCode = dfltDispMngDispCode;
    }

    public String getDispSnValidate() {
        return dispSnValidate;
    }

    public void setDispSnValidate(String dispSnValidate) {
        this.dispSnValidate = dispSnValidate;
    }

    public String getLockDispSnFld() {
        return lockDispSnFld;
    }

    public void setLockDispSnFld(String lockDispSnFld) {
        this.lockDispSnFld = lockDispSnFld;
    }

    public String getDispRefDesigValidate() {
        return dispRefDesigValidate;
    }

    public void setDispRefDesigValidate(String dispRefDesigValidate) {
        this.dispRefDesigValidate = dispRefDesigValidate;
    }

    public String getSubtierSupplierValidate() {
        return subtierSupplierValidate;
    }

    public void setSubtierSupplierValidate(String subtierSupplierValidate) {
        this.subtierSupplierValidate = subtierSupplierValidate;
    }

    public String getValidateRouting() {
        return validateRouting;
    }

    public void setValidateRouting(String validateRouting) {
        this.validateRouting = validateRouting;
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

    public String getFilterOpcodeFindForm() {
        return filterOpcodeFindForm;
    }

    public void setFilterOpcodeFindForm(String filterOpcodeFindForm) {
        this.filterOpcodeFindForm = filterOpcodeFindForm;
    }

    public String getSplitNcWithTaskPlan() {
        return splitNcWithTaskPlan;
    }

    public void setSplitNcWithTaskPlan(String splitNcWithTaskPlan) {
        this.splitNcWithTaskPlan = splitNcWithTaskPlan;
    }

    public String getBinLocationValidate() {
        return binLocationValidate;
    }

    public void setBinLocationValidate(String binLocationValidate) {
        this.binLocationValidate = binLocationValidate;
    }

    public String getSuppressMrpDispUpdates() {
        return suppressMrpDispUpdates;
    }

    public void setSuppressMrpDispUpdates(String suppressMrpDispUpdates) {
        this.suppressMrpDispUpdates = suppressMrpDispUpdates;
    }

    public String getValidateOnSubassyAppliesTo() {
        return validateOnSubassyAppliesTo;
    }

    public void setValidateOnSubassyAppliesTo(String validateOnSubassyAppliesTo) {
        this.validateOnSubassyAppliesTo = validateOnSubassyAppliesTo;
    }

    public String getUseLocationFactoryRel() {
        return useLocationFactoryRel;
    }

    public void setUseLocationFactoryRel(String useLocationFactoryRel) {
        this.useLocationFactoryRel = useLocationFactoryRel;
    }

    public String getUseLocationWorkCenterRel() {
        return useLocationWorkCenterRel;
    }

    public void setUseLocationWorkCenterRel(String useLocationWorkCenterRel) {
        this.useLocationWorkCenterRel = useLocationWorkCenterRel;
    }

    public String getLockCommodity() {
        return lockCommodity;
    }

    public void setLockCommodity(String lockCommodity) {
        this.lockCommodity = lockCommodity;
    }

    public String getCommodityValidate() {
        return commodityValidate;
    }

    public void setCommodityValidate(String commodityValidate) {
        this.commodityValidate = commodityValidate;
    }

    public String getEndusePartModelValidate() {
        return endusePartModelValidate;
    }

    public void setEndusePartModelValidate(String endusePartModelValidate) {
        this.endusePartModelValidate = endusePartModelValidate;
    }

    public String getLockPartFam() {
        return lockPartFam;
    }

    public void setLockPartFam(String lockPartFam) {
        this.lockPartFam = lockPartFam;
    }

    public String getPoValidate() {
        return poValidate;
    }

    public void setPoValidate(String poValidate) {
        this.poValidate = poValidate;
    }

    public String getGtCommRefValidate() {
        return gtCommRefValidate;
    }

    public void setGtCommRefValidate(String gtCommRefValidate) {
        this.gtCommRefValidate = gtCommRefValidate;
    }

    public String getLockProdGroup() {
        return lockProdGroup;
    }

    public void setLockProdGroup(String lockProdGroup) {
        this.lockProdGroup = lockProdGroup;
    }

    public String getLockProdSubgroup() {
        return lockProdSubgroup;
    }

    public void setLockProdSubgroup(String lockProdSubgroup) {
        this.lockProdSubgroup = lockProdSubgroup;
    }

    public String getLockNcReleaseNum() {
        return lockNcReleaseNum;
    }

    public void setLockNcReleaseNum(String lockNcReleaseNum) {
        this.lockNcReleaseNum = lockNcReleaseNum;
    }

    public String getNcReleaseValidate() {
        return ncReleaseValidate;
    }

    public void setNcReleaseValidate(String ncReleaseValidate) {
        this.ncReleaseValidate = ncReleaseValidate;
    }

    public String getLockStepOrder() {
        return lockStepOrder;
    }

    public void setLockStepOrder(String lockStepOrder) {
        this.lockStepOrder = lockStepOrder;
    }

    public String getLockSubstepOrder() {
        return lockSubstepOrder;
    }

    public void setLockSubstepOrder(String lockSubstepOrder) {
        this.lockSubstepOrder = lockSubstepOrder;
    }

    public String getLockNcEndItemSn() {
        return lockNcEndItemSn;
    }

    public void setLockNcEndItemSn(String lockNcEndItemSn) {
        this.lockNcEndItemSn = lockNcEndItemSn;
    }

    public String getForceDefectLoc() {
        return forceDefectLoc;
    }

    public void setForceDefectLoc(String forceDefectLoc) {
        this.forceDefectLoc = forceDefectLoc;
    }
    
    

    public String getIsCommentRevised() {
        return isCommentRevised;
    }

    public void setIsCommentRevised(String isCommentRevised) {
        this.isCommentRevised = isCommentRevised;
    }

    public String getIsAttachmentModified() {
        return isAttachmentModified;
    }

    public void setIsAttachmentModified(String isAttachmentModified) {
        this.isAttachmentModified = isAttachmentModified;
    }

    public String getCommentText() {
        return commentText;
    }

    public void setCommentText(String commentText) {
        this.commentText = commentText;
    }

    public String getUseEmailForNc() {
        return useEmailForNc;
    }

    public void setUseEmailForNc(String useEmailForNc) {
        this.useEmailForNc = useEmailForNc;
    }

    public String getLockPnRevFldGen() {
        return lockPnRevFldGen;
    }

    public void setLockPnRevFldGen(String lockPnRevFldGen) {
        this.lockPnRevFldGen = lockPnRevFldGen;
    }

    public String getNotiTempltWarnUser() {
        return notiTempltWarnUser;
    }

    public void setNotiTempltWarnUser(String notiTmpltWarnUser) {
        this.notiTempltWarnUser = notiTmpltWarnUser;
    }

    public String getNotiTempltEscalation() {
        return notiTempltEscalation;
    }

    public void setNotiTempltEscalation(String notiTmpltEscalation) {
        this.notiTempltEscalation = notiTmpltEscalation;
    }

    public String getNotiTempltAssigned() {
        return notiTempltAssigned;
    }

    public void setNotiTempltAssigned(String notiTmpltAssigned) {
        this.notiTempltAssigned = notiTmpltAssigned;
    }

    public String getNotiTempltApproved() {
        return notiTempltApproved;
    }

    public void setNotiTempltApproved(String notiTmpltApproved) {
        this.notiTempltApproved = notiTmpltApproved;
    }

    public String getNotiTempltTaskCompleted() {
        return notiTempltTaskCompleted;
    }

    public void setNotiTempltTaskCompleted(String notiTmpltTaskCompleted) {
        this.notiTempltTaskCompleted = notiTmpltTaskCompleted;
    }

    public String getUseEmailForApproved() {
        return useEmailForApproved;
    }

    public void setUseEmailForApproved(String useEmailForApproved) {
        this.useEmailForApproved = useEmailForApproved;
    }

    public String getUseEmailForTaskCompleted() {
        return useEmailForTaskCompleted;
    }

    public void setUseEmailForTaskCompleted(String useEmailForTaskCompleted) {
        this.useEmailForTaskCompleted = useEmailForTaskCompleted;
    }

    public String getNotiTempltReassigned() {
        return notiTempltReassigned;
    }

    public void setNotiTempltReassigned(String notiTmpltReassigned) {
        this.notiTempltReassigned = notiTmpltReassigned;
    }

    public String getEditDateDueWoReverse() {
        return editDateDueWoReverse;
    }

    public void setEditDateDueWoReverse(String editDateDueWoReverse) {
        this.editDateDueWoReverse = editDateDueWoReverse;
    }

    public String getAppliesToSfeIp() {
        return appliesToSfeIp;
    }

    public void setAppliesToSfeIp(String appliesToSfeIp) {
        this.appliesToSfeIp = appliesToSfeIp;
    }

    public String getAppliesToSfeSn() {
        return appliesToSfeSn;
    }

    public void setAppliesToSfeSn(String appliesToSfeSn) {
        this.appliesToSfeSn = appliesToSfeSn;
    }

    public String getAppliesToShopFloor() {
        return appliesToShopFloor;
    }

    public void setAppliesToShopFloor(String appliesToShopFloor) {
        this.appliesToShopFloor = appliesToShopFloor;
    }

    public BigDecimal getAutoCloseBelowExtendedCost() {
        return autoCloseBelowExtendedCost;
    }

    public void setAutoCloseBelowExtendedCost(BigDecimal autoCloseBelowExtendedCost) {
        this.autoCloseBelowExtendedCost = autoCloseBelowExtendedCost;
    }

    public String getEditCustomerWoReverse() {
        return editCustomerWoReverse;
    }

    public void setEditCustomerWoReverse(String editCustomerWoReverse) {
        this.editCustomerWoReverse = editCustomerWoReverse;
    }

    public String getDiscrepancyDesc() {
        return discrepancyDesc;
    }

    public void setDiscrepancyDesc(String discrepancyDesc) {
        this.discrepancyDesc = discrepancyDesc;
    }

    public String getDispositionDesc() {
        return dispositionDesc;
    }

    public void setDispositionDesc(String dispositionDesc) {
        this.dispositionDesc = dispositionDesc;
    }

    public String getEditOwnerWoReverse() {
        return editOwnerWoReverse;
    }

    public void setEditOwnerWoReverse(String editOwnerWoReverse) {
        this.editOwnerWoReverse = editOwnerWoReverse;
    }

    public String getValidateResponsibleUser() {
        return validateResponsibleUser;
    }

    public void setValidateResponsibleUser(String validateResponsibleUser) {
        this.validateResponsibleUser = validateResponsibleUser;
    }

    public String getValidateAssignedToDueDateWd() {
        return validateAssignedToDueDateWd;
    }

    public void setValidateAssignedToDueDateWd(String validateAssignedToDueDateWd) {
        this.validateAssignedToDueDateWd = validateAssignedToDueDateWd;
    }

    public String getValidateAssignedToDueDateWcl() {
        return validateAssignedToDueDateWcl;
    }

    public void setValidateAssignedToDueDateWcl(String validateAssignedToDueDateWcl) {
        this.validateAssignedToDueDateWcl = validateAssignedToDueDateWcl;
    }

    public String getDfltCustomerReportableVal() {
        return dfltCustomerReportableVal;
    }

    public void setDfltCustomerReportableVal(String dfltCustomerReportableVal) {
        this.dfltCustomerReportableVal = dfltCustomerReportableVal;
    }
    
    public String getForceCustNcNum() {
        return forceCustNcNum;
    }
    
    public void setForceCustNcNum(String forceCustNcNum) {
        this.forceCustNcNum = forceCustNcNum;
    }
    
    public String getForceSalesOrderNum() {
        return forceSalesOrderNum;
    }
    
    public void setForceSalesOrderNum(String forceSalesOrderNum) {
        this.forceSalesOrderNum = forceSalesOrderNum;
    }
    
    public String getForceSalesOrderLineNum() {
        return forceSalesOrderLineNum;
    }
    
    public void setForceSalesOrderLineNum(String forceSalesOrderLineNum) {
        this.forceSalesOrderLineNum = forceSalesOrderLineNum;
    }
    
    public String getForceEndItemSn() {
        return forceEndItemSn;
    }

    public void setForceEndItemSn(String forceEndItemSn) {
        this.forceEndItemSn = forceEndItemSn;
    }

    public String getReqApprRejectReason() {
        return reqApprRejectReason;
    }

    public void setReqApprRejectReason(String reqApprRejectReason) {
        this.reqApprRejectReason = reqApprRejectReason;
    }

    public String getReqApprRejectComment() {
        return reqApprRejectComment;
    }

    public void setReqApprRejectComment(String reqApprRejectComment) {
        this.reqApprRejectComment = reqApprRejectComment;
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
