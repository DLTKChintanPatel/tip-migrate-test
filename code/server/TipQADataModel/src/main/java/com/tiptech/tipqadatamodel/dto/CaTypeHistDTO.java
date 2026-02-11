// LINT_TAG 89FFF1C3D2F53958EC897A9052FF88681FC0D2F449713B0673C3CA7410FBE5ED
/*
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

/**
 *
 * @author Paul
 */
public class CaTypeHistDTO {

    // main class
    private long caTypeHistPk;
    private String type;
    private long typeRev;
    private String typeDesc;
    private String flwAssignmnt;
    private String approveAssignmnt;
    private String waitClsAssignmnt;
    private Long dfltRespDays;
    private String alwVdFromNew;
    private String alwVdFromWca;
    private String alwVdFromWa;
    private String alwVdFromWfl;
    private String alwVdFromWcl;
    private String alwVdFromCls;
    private String pnValidate;
    private String contractValidate;
    private String projectValidate;
    private String priorityValidate;
    private String snValidate;
    private String alwRvrsFromCls;
    private Date revDate;
    private String whoModified;
    private String rvrsCmntPrmpt;
    private String allowCaInSrRpt;
    private String calcRespWWrkday;
    private String appliesToSr;
    private String wcaAssignmnt;
    private String lockSupplierFld;
    private String lockPnFld;
    private String lockContractFld;
    private String lockProjectFld;
    private String lockPriorityFld;
    private String lockPoFld;
    private String useCaToCc;
    private String useCaToCa;
    private String useCaToStdText;
    private Long typeCaPopup;
    private String frcDsplyCaPop;
    private String frcCmpltCaPop;
    private Integer escNotifyNew;
    private Integer escOverdueNew;
    private Integer escNotifyWca;
    private Integer escOverdueWca;
    private Integer escNotifyWa;
    private Integer escOverdueWa;
    private Integer escNotifyWfl;
    private Integer escOverdueWfl;
    private Integer escNotifyWcl;
    private Integer escOverdueWcl;
    private String caShowCaDesc;
    private String caShowCcDesc;
    private String reasCmntPrmpt;
    private Long typeDisPopup;
    private String frcDsplyDisPop;
    private String frcCmpltDisPop;
    private String lockPlannerFld;
    private Long typeFlwPopup;
    private String frcDsplyFlwPop;
    private String frcCmpltFlwPop;
    private long typeIdnPopup;
    private String frcDsplyIdnPop;
    private String frcCmpltIdnPop;
    private String programValidate;
    private String lockProgramFld;
    private String printCaPopup;
    private String printDisPopup;
    private String printFlwPopup;
    private String printIdnPopup;
    private String alwIdentEdit;
    private Long typeOrder;
    private String businessUnit;
    private String lockCaLotQty;
    private String lockCaQtyInsp;
    private String lockCaQtyNc;
    private String customerNumberValidate;
    private String lockCustomerNumber;
    private String useCaToCategory;
    private String resetEscIfReassign;
    private String autoAssignAuthorWa;
    private String autoAssignAuthorWfl;
    private String autoAssignAuthorWcl;
    private String factryCdValidate;
    private String locationValidate;
    private String lockLocationFld;
    private String fillCcWca;
    private String fillCaWca;
    private String activateTaskPlanningDis;
    private String mustCompleteAssignTo;
    private String caTypeClass;
    private String mustEnterCaDesc;
    private String mustEnterPaDesc;
    private String forceCaSummary;
    private Long commentsMtsn;
    private long attachmentGrp;
    private String forceProcessDis;
    private String fillPcNew;
    private String fillCatNew;
    private String poNumberValidate;
    private String lockPoLineFld;
    private String wcaAssignmntCc;
    private String flwAssignmntCc;
    private String waitClsAssignmntCc;
    private String appliesToPs;
    private String wcValidate;
    private String lockWorkCntrFld;
    private String lockCategoryFld;
    private String lockProcessFld;
    private String validateFracasIdentifier;
    private String useDateResponseReceived;
    private String mustEnterDiscrepancyDesc;
    private Long dfltFollowupDays;
    private String typeStyle;
    private String emergencyResponse;
    private String containment;
    private String effectiveness;
    private String allowPopupPrinting;
    private String lockSiteCode;
    private Long defaultContainDays;
    private String mustEnterCauseDesc;
    private String mustEnterContainmentText;
    private String forceReassignComment;
    private String forceReverseComment;
    private String allowPortalViewWoCause;
    private String priorityRatingValidate;
    private String forceCaDateIdentified;
    private String requireCanumber;
    private String useCaToProcess;
    private String useCaTypeToFactory;
    private String activateFirstPass;
    private String lockWorkSupervisorFld;
    private String workSupervisorValidate;
    private String ignorePredecessor;
    private String lockDateCreated;
    private String reqFollowupComment;
    private String reqFollowupCommentTask;
    private String promptDateExtendedComment;
    private String requireDateExtendedComment;
    private String useCaToDefectLocation;
    private String lockBuyerFld;
    private String forceLotQty;
    private String forceInspectQty;
    private String forceNcQty;
    private String categoryValidate;
    private String processValidate;
    private String forceCostOfQuality;
    private String restrictTaskCompletion;
    private String mslLevelValidate;
    private String plannerValidate;
    private String productGroupValidate;
    private String productSubGroupValidate;
    private String manPartNumValidate;
    private String siteCodeValidate;
    private String buyerValidate;
    private String supplierPartValidate;
    private String woValidate;
    private String drawingNumValidate;
    private String drawingRevValidate;
    private String enditemSnValidate;
    private String custCaNumberValidate;
    private String lotNumValidate;
    private String partCriticalityValidate;
    private String costValidate;
    private String quantityValidate;
    private String salesOrdNumValidate;
    private String salesOrdLineNumValidate;
    private String forceDateActionDue;
    private String defLocValidate;
    private String lockDefLocFld;
    private String activateHumanFactor;
    private String validateHumanFactorCategory;
    private String lockHumanFactorCategory;
    private String editSupplierWoReverse;
    private String editSummaryWoReverse;
    private String editPartWoReverse;
    private String editAssocDocsWoReverse;
    private String editWorkOrderWoReverse;
    private String editFactoryWoReverse;
    private String editWorkCenterWoReverse;
    private String editFracasWoReverse;
    private String editDateRespRecWoReverse;
    private String editDateRespDueWoReverse;
    private String editDateExtendedWoReverse;
    private String editCaPriorityWoReverse;
    private String editAssocPartsWoReverse;
    private String editCustDueDateWoReverse;
    private String editDateSubCustWoReverse;
    private String editProjContWoReverse;
    private String editPopupWoReverseId;
    private String editCatOnDiscrepTab;
    private String editProcessOnDiscrepTab;
    private String editDefLocOnDiscrepTab;
    private String editDiscDescOnDiscrepTab;
    private String editPopupWoReverseDisc;
    private String editCauseOnCauseTab;
    private String editCauseDescOnCauseTab;
    private String editCaOnCauseTab;
    private String editCaDescOnCauseTab;
    private String editPopupWoReverseWca;
    private String editFlwCommOnFlwTab;
    private String editDateActDueOnFlwTab;
    private String editDateEffOnFlwTab;
    private String editQtyEffOnFlwTab;
    private String editUnitEffOnFlwTab;
    private String editPopupWoReverseFlw;
    private String activateParallelEmails;
    private String editPrevDescOnCauseTab;
    private String custDueDateValidate;
    private String dateSubmitToCustValidate;
    private String consolidateTaskPlan;
    private String restrictCls;
    private String disableTaskPlan;
    private String allowTypeEditTaskPlanReq;
    private String useProjectToProgram;
    private String useRiskAssessment;
    private String editLocationCodeWoReverse;
    private String enableApprovalRelation;
    private Long caTypePk;
    private String mustEnterEffectivenessText;
    private String editTaskPlanDateComplete;
    private String limitReassignToAuthor;
    private String calcWflDueWithDefFlwDays;
    private String subtierSupplierValidate;

    // ext table, only for data not in main table
    private String useEmailForCa;
    private String notiTempltWarnUser;
    private String notiTempltReassigned;
    private String notiTempltEscalation;
    private String notiTempltAssigned;

    private String reqTaskActionDueDate;
    private String statusForTaskEmail;
    private String sendTaskEmailAssigned;
    private String sendTaskEmailApproved;
    private String sendTaskEmailPrior;
    private Integer taskEscNotify;
    private Integer taskEscOverdue;

    private Long dfltEffectivenessDays;
    private String useDateEffectivenessDue;
    private String requireCommentOnDateExtended;

    public CaTypeHistDTO() {
    }

    public long getCaTypeHistPk() {
        return caTypeHistPk;
    }

    public void setCaTypeHistPk(long caTypeHistPk) {
        this.caTypeHistPk = caTypeHistPk;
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

    public String getFlwAssignmnt() {
        return flwAssignmnt;
    }

    public void setFlwAssignmnt(String flwAssignmnt) {
        this.flwAssignmnt = flwAssignmnt;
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

    public Long getDfltRespDays() {
        return dfltRespDays;
    }

    public void setDfltRespDays(Long dfltRespDays) {
        this.dfltRespDays = dfltRespDays;
    }

    public String getAlwVdFromNew() {
        return alwVdFromNew;
    }

    public void setAlwVdFromNew(String alwVdFromNew) {
        this.alwVdFromNew = alwVdFromNew;
    }

    public String getAlwVdFromWca() {
        return alwVdFromWca;
    }

    public void setAlwVdFromWca(String alwVdFromWca) {
        this.alwVdFromWca = alwVdFromWca;
    }

    public String getAlwVdFromWa() {
        return alwVdFromWa;
    }

    public void setAlwVdFromWa(String alwVdFromWa) {
        this.alwVdFromWa = alwVdFromWa;
    }

    public String getAlwVdFromWfl() {
        return alwVdFromWfl;
    }

    public void setAlwVdFromWfl(String alwVdFromWfl) {
        this.alwVdFromWfl = alwVdFromWfl;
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

    public String getAlwRvrsFromCls() {
        return alwRvrsFromCls;
    }

    public void setAlwRvrsFromCls(String alwRvrsFromCls) {
        this.alwRvrsFromCls = alwRvrsFromCls;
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

    public String getRvrsCmntPrmpt() {
        return rvrsCmntPrmpt;
    }

    public void setRvrsCmntPrmpt(String rvrsCmntPrmpt) {
        this.rvrsCmntPrmpt = rvrsCmntPrmpt;
    }

    public String getAllowCaInSrRpt() {
        return allowCaInSrRpt;
    }

    public void setAllowCaInSrRpt(String allowCaInSrRpt) {
        this.allowCaInSrRpt = allowCaInSrRpt;
    }

    public String getCalcRespWWrkday() {
        return calcRespWWrkday;
    }

    public void setCalcRespWWrkday(String calcRespWWrkday) {
        this.calcRespWWrkday = calcRespWWrkday;
    }

    public String getAppliesToSr() {
        return appliesToSr;
    }

    public void setAppliesToSr(String appliesToSr) {
        this.appliesToSr = appliesToSr;
    }

    public String getWcaAssignmnt() {
        return wcaAssignmnt;
    }

    public void setWcaAssignmnt(String wcaAssignmnt) {
        this.wcaAssignmnt = wcaAssignmnt;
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

    public String getLockPriorityFld() {
        return lockPriorityFld;
    }

    public void setLockPriorityFld(String lockPriorityFld) {
        this.lockPriorityFld = lockPriorityFld;
    }

    public String getLockPoFld() {
        return lockPoFld;
    }

    public void setLockPoFld(String lockPoFld) {
        this.lockPoFld = lockPoFld;
    }

    public String getUseCaToCc() {
        return useCaToCc;
    }

    public void setUseCaToCc(String useCaToCc) {
        this.useCaToCc = useCaToCc;
    }

    public String getUseCaToCa() {
        return useCaToCa;
    }

    public void setUseCaToCa(String useCaToCa) {
        this.useCaToCa = useCaToCa;
    }

    public String getUseCaToStdText() {
        return useCaToStdText;
    }

    public void setUseCaToStdText(String useCaToStdText) {
        this.useCaToStdText = useCaToStdText;
    }

    public Long getTypeCaPopup() {
        return typeCaPopup;
    }

    public void setTypeCaPopup(Long typeCaPopup) {
        this.typeCaPopup = typeCaPopup;
    }

    public String getFrcDsplyCaPop() {
        return frcDsplyCaPop;
    }

    public void setFrcDsplyCaPop(String frcDsplyCaPop) {
        this.frcDsplyCaPop = frcDsplyCaPop;
    }

    public String getFrcCmpltCaPop() {
        return frcCmpltCaPop;
    }

    public void setFrcCmpltCaPop(String frcCmpltCaPop) {
        this.frcCmpltCaPop = frcCmpltCaPop;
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

    public Integer getEscNotifyWfl() {
        return escNotifyWfl;
    }

    public void setEscNotifyWfl(Integer escNotifyWfl) {
        this.escNotifyWfl = escNotifyWfl;
    }

    public Integer getEscOverdueWfl() {
        return escOverdueWfl;
    }

    public void setEscOverdueWfl(Integer escOverdueWfl) {
        this.escOverdueWfl = escOverdueWfl;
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

    public String getCaShowCaDesc() {
        return caShowCaDesc;
    }

    public void setCaShowCaDesc(String caShowCaDesc) {
        this.caShowCaDesc = caShowCaDesc;
    }

    public String getCaShowCcDesc() {
        return caShowCcDesc;
    }

    public void setCaShowCcDesc(String caShowCcDesc) {
        this.caShowCcDesc = caShowCcDesc;
    }

    public String getReasCmntPrmpt() {
        return reasCmntPrmpt;
    }

    public void setReasCmntPrmpt(String reasCmntPrmpt) {
        this.reasCmntPrmpt = reasCmntPrmpt;
    }

    public Long getTypeDisPopup() {
        return typeDisPopup;
    }

    public void setTypeDisPopup(Long typeDisPopup) {
        this.typeDisPopup = typeDisPopup;
    }

    public String getFrcDsplyDisPop() {
        return frcDsplyDisPop;
    }

    public void setFrcDsplyDisPop(String frcDsplyDisPop) {
        this.frcDsplyDisPop = frcDsplyDisPop;
    }

    public String getFrcCmpltDisPop() {
        return frcCmpltDisPop;
    }

    public void setFrcCmpltDisPop(String frcCmpltDisPop) {
        this.frcCmpltDisPop = frcCmpltDisPop;
    }

    public String getLockPlannerFld() {
        return lockPlannerFld;
    }

    public void setLockPlannerFld(String lockPlannerFld) {
        this.lockPlannerFld = lockPlannerFld;
    }

    public Long getTypeFlwPopup() {
        return typeFlwPopup;
    }

    public void setTypeFlwPopup(Long typeFlwPopup) {
        this.typeFlwPopup = typeFlwPopup;
    }

    public String getFrcDsplyFlwPop() {
        return frcDsplyFlwPop;
    }

    public void setFrcDsplyFlwPop(String frcDsplyFlwPop) {
        this.frcDsplyFlwPop = frcDsplyFlwPop;
    }

    public String getFrcCmpltFlwPop() {
        return frcCmpltFlwPop;
    }

    public void setFrcCmpltFlwPop(String frcCmpltFlwPop) {
        this.frcCmpltFlwPop = frcCmpltFlwPop;
    }

    public long getTypeIdnPopup() {
        return typeIdnPopup;
    }

    public void setTypeIdnPopup(long typeIdnPopup) {
        this.typeIdnPopup = typeIdnPopup;
    }

    public String getFrcDsplyIdnPop() {
        return frcDsplyIdnPop;
    }

    public void setFrcDsplyIdnPop(String frcDsplyIdnPop) {
        this.frcDsplyIdnPop = frcDsplyIdnPop;
    }

    public String getFrcCmpltIdnPop() {
        return frcCmpltIdnPop;
    }

    public void setFrcCmpltIdnPop(String frcCmpltIdnPop) {
        this.frcCmpltIdnPop = frcCmpltIdnPop;
    }

    public String getProgramValidate() {
        return programValidate;
    }

    public void setProgramValidate(String programValidate) {
        this.programValidate = programValidate;
    }

    public String getLockProgramFld() {
        return lockProgramFld;
    }

    public void setLockProgramFld(String lockProgramFld) {
        this.lockProgramFld = lockProgramFld;
    }

    public String getPrintCaPopup() {
        return printCaPopup;
    }

    public void setPrintCaPopup(String printCaPopup) {
        this.printCaPopup = printCaPopup;
    }

    public String getPrintDisPopup() {
        return printDisPopup;
    }

    public void setPrintDisPopup(String printDisPopup) {
        this.printDisPopup = printDisPopup;
    }

    public String getPrintFlwPopup() {
        return printFlwPopup;
    }

    public void setPrintFlwPopup(String printFlwPopup) {
        this.printFlwPopup = printFlwPopup;
    }

    public String getPrintIdnPopup() {
        return printIdnPopup;
    }

    public void setPrintIdnPopup(String printIdnPopup) {
        this.printIdnPopup = printIdnPopup;
    }

    public String getAlwIdentEdit() {
        return alwIdentEdit;
    }

    public void setAlwIdentEdit(String alwIdentEdit) {
        this.alwIdentEdit = alwIdentEdit;
    }

    public Long getTypeOrder() {
        return typeOrder;
    }

    public void setTypeOrder(Long typeOrder) {
        this.typeOrder = typeOrder;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getLockCaLotQty() {
        return lockCaLotQty;
    }

    public void setLockCaLotQty(String lockCaLotQty) {
        this.lockCaLotQty = lockCaLotQty;
    }

    public String getLockCaQtyInsp() {
        return lockCaQtyInsp;
    }

    public void setLockCaQtyInsp(String lockCaQtyInsp) {
        this.lockCaQtyInsp = lockCaQtyInsp;
    }

    public String getLockCaQtyNc() {
        return lockCaQtyNc;
    }

    public void setLockCaQtyNc(String lockCaQtyNc) {
        this.lockCaQtyNc = lockCaQtyNc;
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

    public String getUseCaToCategory() {
        return useCaToCategory;
    }

    public void setUseCaToCategory(String useCaToCategory) {
        this.useCaToCategory = useCaToCategory;
    }

    public String getResetEscIfReassign() {
        return resetEscIfReassign;
    }

    public void setResetEscIfReassign(String resetEscIfReassign) {
        this.resetEscIfReassign = resetEscIfReassign;
    }

    public String getAutoAssignAuthorWa() {
        return autoAssignAuthorWa;
    }

    public void setAutoAssignAuthorWa(String autoAssignAuthorWa) {
        this.autoAssignAuthorWa = autoAssignAuthorWa;
    }

    public String getAutoAssignAuthorWfl() {
        return autoAssignAuthorWfl;
    }

    public void setAutoAssignAuthorWfl(String autoAssignAuthorWfl) {
        this.autoAssignAuthorWfl = autoAssignAuthorWfl;
    }

    public String getAutoAssignAuthorWcl() {
        return autoAssignAuthorWcl;
    }

    public void setAutoAssignAuthorWcl(String autoAssignAuthorWcl) {
        this.autoAssignAuthorWcl = autoAssignAuthorWcl;
    }

    public String getFactryCdValidate() {
        return factryCdValidate;
    }

    public void setFactryCdValidate(String factryCdValidate) {
        this.factryCdValidate = factryCdValidate;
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

    public String getActivateTaskPlanningDis() {
        return activateTaskPlanningDis;
    }

    public void setActivateTaskPlanningDis(String activateTaskPlanningDis) {
        this.activateTaskPlanningDis = activateTaskPlanningDis;
    }

    public String getMustCompleteAssignTo() {
        return mustCompleteAssignTo;
    }

    public void setMustCompleteAssignTo(String mustCompleteAssignTo) {
        this.mustCompleteAssignTo = mustCompleteAssignTo;
    }

    public String getCaTypeClass() {
        return caTypeClass;
    }

    public void setCaTypeClass(String caTypeClass) {
        this.caTypeClass = caTypeClass;
    }

    public String getMustEnterCaDesc() {
        return mustEnterCaDesc;
    }

    public void setMustEnterCaDesc(String mustEnterCaDesc) {
        this.mustEnterCaDesc = mustEnterCaDesc;
    }

    public String getMustEnterPaDesc() {
        return mustEnterPaDesc;
    }

    public void setMustEnterPaDesc(String mustEnterPaDesc) {
        this.mustEnterPaDesc = mustEnterPaDesc;
    }

    public String getForceCaSummary() {
        return forceCaSummary;
    }

    public void setForceCaSummary(String forceCaSummary) {
        this.forceCaSummary = forceCaSummary;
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

    public String getForceProcessDis() {
        return forceProcessDis;
    }

    public void setForceProcessDis(String forceProcessDis) {
        this.forceProcessDis = forceProcessDis;
    }

    public String getFillPcNew() {
        return fillPcNew;
    }

    public void setFillPcNew(String fillPcNew) {
        this.fillPcNew = fillPcNew;
    }

    public String getFillCatNew() {
        return fillCatNew;
    }

    public void setFillCatNew(String fillCatNew) {
        this.fillCatNew = fillCatNew;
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

    public String getWcaAssignmntCc() {
        return wcaAssignmntCc;
    }

    public void setWcaAssignmntCc(String wcaAssignmntCc) {
        this.wcaAssignmntCc = wcaAssignmntCc;
    }

    public String getFlwAssignmntCc() {
        return flwAssignmntCc;
    }

    public void setFlwAssignmntCc(String flwAssignmntCc) {
        this.flwAssignmntCc = flwAssignmntCc;
    }

    public String getWaitClsAssignmntCc() {
        return waitClsAssignmntCc;
    }

    public void setWaitClsAssignmntCc(String waitClsAssignmntCc) {
        this.waitClsAssignmntCc = waitClsAssignmntCc;
    }

    public String getAppliesToPs() {
        return appliesToPs;
    }

    public void setAppliesToPs(String appliesToPs) {
        this.appliesToPs = appliesToPs;
    }

    public String getWcValidate() {
        return wcValidate;
    }

    public void setWcValidate(String wcValidate) {
        this.wcValidate = wcValidate;
    }

    public String getLockWorkCntrFld() {
        return lockWorkCntrFld;
    }

    public void setLockWorkCntrFld(String lockWorkCntrFld) {
        this.lockWorkCntrFld = lockWorkCntrFld;
    }

    public String getLockCategoryFld() {
        return lockCategoryFld;
    }

    public void setLockCategoryFld(String lockCategoryFld) {
        this.lockCategoryFld = lockCategoryFld;
    }

    public String getLockProcessFld() {
        return lockProcessFld;
    }

    public void setLockProcessFld(String lockProcessFld) {
        this.lockProcessFld = lockProcessFld;
    }

    public String getValidateFracasIdentifier() {
        return validateFracasIdentifier;
    }

    public void setValidateFracasIdentifier(String validateFracasIdentifier) {
        this.validateFracasIdentifier = validateFracasIdentifier;
    }

    public String getUseDateResponseReceived() {
        return useDateResponseReceived;
    }

    public void setUseDateResponseReceived(String useDateResponseReceived) {
        this.useDateResponseReceived = useDateResponseReceived;
    }

    public String getMustEnterDiscrepancyDesc() {
        return mustEnterDiscrepancyDesc;
    }

    public void setMustEnterDiscrepancyDesc(String mustEnterDiscrepancyDesc) {
        this.mustEnterDiscrepancyDesc = mustEnterDiscrepancyDesc;
    }

    public Long getDfltFollowupDays() {
        return dfltFollowupDays;
    }

    public void setDfltFollowupDays(Long dfltFollowupDays) {
        this.dfltFollowupDays = dfltFollowupDays;
    }

    public String getTypeStyle() {
        return typeStyle;
    }

    public void setTypeStyle(String typeStyle) {
        this.typeStyle = typeStyle;
    }

    public String getEmergencyResponse() {
        return emergencyResponse;
    }

    public void setEmergencyResponse(String emergencyResponse) {
        this.emergencyResponse = emergencyResponse;
    }

    public String getContainment() {
        return containment;
    }

    public void setContainment(String containment) {
        this.containment = containment;
    }

    public String getEffectiveness() {
        return effectiveness;
    }

    public void setEffectiveness(String effectiveness) {
        this.effectiveness = effectiveness;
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

    public Long getDefaultContainDays() {
        return defaultContainDays;
    }

    public void setDefaultContainDays(Long defaultContainDays) {
        this.defaultContainDays = defaultContainDays;
    }

    public String getMustEnterCauseDesc() {
        return mustEnterCauseDesc;
    }

    public void setMustEnterCauseDesc(String mustEnterCauseDesc) {
        this.mustEnterCauseDesc = mustEnterCauseDesc;
    }

    public String getMustEnterContainmentText() {
        return mustEnterContainmentText;
    }

    public void setMustEnterContainmentText(String mustEnterContainmentText) {
        this.mustEnterContainmentText = mustEnterContainmentText;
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

    public String getAllowPortalViewWoCause() {
        return allowPortalViewWoCause;
    }

    public void setAllowPortalViewWoCause(String allowPortalViewWoCause) {
        this.allowPortalViewWoCause = allowPortalViewWoCause;
    }

    public String getPriorityRatingValidate() {
        return priorityRatingValidate;
    }

    public void setPriorityRatingValidate(String priorityRatingValidate) {
        this.priorityRatingValidate = priorityRatingValidate;
    }

    public String getForceCaDateIdentified() {
        return forceCaDateIdentified;
    }

    public void setForceCaDateIdentified(String forceCaDateIdentified) {
        this.forceCaDateIdentified = forceCaDateIdentified;
    }

    public String getRequireCanumber() {
        return requireCanumber;
    }

    public void setRequireCanumber(String requireCanumber) {
        this.requireCanumber = requireCanumber;
    }

    public String getUseCaToProcess() {
        return useCaToProcess;
    }

    public void setUseCaToProcess(String useCaToProcess) {
        this.useCaToProcess = useCaToProcess;
    }

    public String getUseCaTypeToFactory() {
        return useCaTypeToFactory;
    }

    public void setUseCaTypeToFactory(String useCaTypeToFactory) {
        this.useCaTypeToFactory = useCaTypeToFactory;
    }

    public String getActivateFirstPass() {
        return activateFirstPass;
    }

    public void setActivateFirstPass(String activateFirstPass) {
        this.activateFirstPass = activateFirstPass;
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

    public String getIgnorePredecessor() {
        return ignorePredecessor;
    }

    public void setIgnorePredecessor(String ignorePredecessor) {
        this.ignorePredecessor = ignorePredecessor;
    }

    public String getLockDateCreated() {
        return lockDateCreated;
    }

    public void setLockDateCreated(String lockDateCreated) {
        this.lockDateCreated = lockDateCreated;
    }

    public String getReqFollowupComment() {
        return reqFollowupComment;
    }

    public void setReqFollowupComment(String reqFollowupComment) {
        this.reqFollowupComment = reqFollowupComment;
    }

    public String getReqFollowupCommentTask() {
        return reqFollowupCommentTask;
    }

    public void setReqFollowupCommentTask(String reqFollowupCommentTask) {
        this.reqFollowupCommentTask = reqFollowupCommentTask;
    }

    public String getPromptDateExtendedComment() {
        return promptDateExtendedComment;
    }

    public void setPromptDateExtendedComment(String promptDateExtendedComment) {
        this.promptDateExtendedComment = promptDateExtendedComment;
    }

    public String getRequireDateExtendedComment() {
        return requireDateExtendedComment;
    }

    public void setRequireDateExtendedComment(String requireDateExtendedComment) {
        this.requireDateExtendedComment = requireDateExtendedComment;
    }

    public String getUseCaToDefectLocation() {
        return useCaToDefectLocation;
    }

    public void setUseCaToDefectLocation(String useCaToDefectLocation) {
        this.useCaToDefectLocation = useCaToDefectLocation;
    }

    public String getLockBuyerFld() {
        return lockBuyerFld;
    }

    public void setLockBuyerFld(String lockBuyerFld) {
        this.lockBuyerFld = lockBuyerFld;
    }

    public String getForceLotQty() {
        return forceLotQty;
    }

    public void setForceLotQty(String forceLotQty) {
        this.forceLotQty = forceLotQty;
    }

    public String getForceInspectQty() {
        return forceInspectQty;
    }

    public void setForceInspectQty(String forceInspectQty) {
        this.forceInspectQty = forceInspectQty;
    }

    public String getForceNcQty() {
        return forceNcQty;
    }

    public void setForceNcQty(String forceNcQty) {
        this.forceNcQty = forceNcQty;
    }

    public String getCategoryValidate() {
        return categoryValidate;
    }

    public void setCategoryValidate(String categoryValidate) {
        this.categoryValidate = categoryValidate;
    }

    public String getProcessValidate() {
        return processValidate;
    }

    public void setProcessValidate(String processValidate) {
        this.processValidate = processValidate;
    }

    public String getForceCostOfQuality() {
        return forceCostOfQuality;
    }

    public void setForceCostOfQuality(String forceCostOfQuality) {
        this.forceCostOfQuality = forceCostOfQuality;
    }

    public String getRestrictTaskCompletion() {
        return restrictTaskCompletion;
    }

    public void setRestrictTaskCompletion(String restrictTaskCompletion) {
        this.restrictTaskCompletion = restrictTaskCompletion;
    }

    public String getMslLevelValidate() {
        return mslLevelValidate;
    }

    public void setMslLevelValidate(String mslLevelValidate) {
        this.mslLevelValidate = mslLevelValidate;
    }

    public String getPlannerValidate() {
        return plannerValidate;
    }

    public void setPlannerValidate(String plannerValidate) {
        this.plannerValidate = plannerValidate;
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

    public String getManPartNumValidate() {
        return manPartNumValidate;
    }

    public void setManPartNumValidate(String manPartNumValidate) {
        this.manPartNumValidate = manPartNumValidate;
    }

    public String getSiteCodeValidate() {
        return siteCodeValidate;
    }

    public void setSiteCodeValidate(String siteCodeValidate) {
        this.siteCodeValidate = siteCodeValidate;
    }

    public String getBuyerValidate() {
        return buyerValidate;
    }

    public void setBuyerValidate(String buyerValidate) {
        this.buyerValidate = buyerValidate;
    }

    public String getSupplierPartValidate() {
        return supplierPartValidate;
    }

    public void setSupplierPartValidate(String supplierPartValidate) {
        this.supplierPartValidate = supplierPartValidate;
    }

    public String getWoValidate() {
        return woValidate;
    }

    public void setWoValidate(String woValidate) {
        this.woValidate = woValidate;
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

    public String getEnditemSnValidate() {
        return enditemSnValidate;
    }

    public void setEnditemSnValidate(String enditemSnValidate) {
        this.enditemSnValidate = enditemSnValidate;
    }

    public String getCustCaNumberValidate() {
        return custCaNumberValidate;
    }

    public void setCustCaNumberValidate(String custCaNumberValidate) {
        this.custCaNumberValidate = custCaNumberValidate;
    }

    public String getLotNumValidate() {
        return lotNumValidate;
    }

    public void setLotNumValidate(String lotNumValidate) {
        this.lotNumValidate = lotNumValidate;
    }

    public String getPartCriticalityValidate() {
        return partCriticalityValidate;
    }

    public void setPartCriticalityValidate(String partCriticalityValidate) {
        this.partCriticalityValidate = partCriticalityValidate;
    }

    public String getCostValidate() {
        return costValidate;
    }

    public void setCostValidate(String costValidate) {
        this.costValidate = costValidate;
    }

    public String getQuantityValidate() {
        return quantityValidate;
    }

    public void setQuantityValidate(String quantityValidate) {
        this.quantityValidate = quantityValidate;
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

    public String getForceDateActionDue() {
        return forceDateActionDue;
    }

    public void setForceDateActionDue(String forceDateActionDue) {
        this.forceDateActionDue = forceDateActionDue;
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

    public String getActivateHumanFactor() {
        return activateHumanFactor;
    }

    public void setActivateHumanFactor(String activateHumanFactor) {
        this.activateHumanFactor = activateHumanFactor;
    }

    public String getValidateHumanFactorCategory() {
        return validateHumanFactorCategory;
    }

    public void setValidateHumanFactorCategory(String validateHumanFactorCategory) {
        this.validateHumanFactorCategory = validateHumanFactorCategory;
    }

    public String getLockHumanFactorCategory() {
        return lockHumanFactorCategory;
    }

    public void setLockHumanFactorCategory(String lockHumanFactorCategory) {
        this.lockHumanFactorCategory = lockHumanFactorCategory;
    }

    public String getEditSupplierWoReverse() {
        return editSupplierWoReverse;
    }

    public void setEditSupplierWoReverse(String editSupplierWoReverse) {
        this.editSupplierWoReverse = editSupplierWoReverse;
    }

    public String getEditSummaryWoReverse() {
        return editSummaryWoReverse;
    }

    public void setEditSummaryWoReverse(String editSummaryWoReverse) {
        this.editSummaryWoReverse = editSummaryWoReverse;
    }

    public String getEditPartWoReverse() {
        return editPartWoReverse;
    }

    public void setEditPartWoReverse(String editPartWoReverse) {
        this.editPartWoReverse = editPartWoReverse;
    }

    public String getEditAssocDocsWoReverse() {
        return editAssocDocsWoReverse;
    }

    public void setEditAssocDocsWoReverse(String editAssocDocsWoReverse) {
        this.editAssocDocsWoReverse = editAssocDocsWoReverse;
    }

    public String getEditWorkOrderWoReverse() {
        return editWorkOrderWoReverse;
    }

    public void setEditWorkOrderWoReverse(String editWorkOrderWoReverse) {
        this.editWorkOrderWoReverse = editWorkOrderWoReverse;
    }

    public String getEditFactoryWoReverse() {
        return editFactoryWoReverse;
    }

    public void setEditFactoryWoReverse(String editFactoryWoReverse) {
        this.editFactoryWoReverse = editFactoryWoReverse;
    }

    public String getEditWorkCenterWoReverse() {
        return editWorkCenterWoReverse;
    }

    public void setEditWorkCenterWoReverse(String editWorkCenterWoReverse) {
        this.editWorkCenterWoReverse = editWorkCenterWoReverse;
    }

    public String getEditFracasWoReverse() {
        return editFracasWoReverse;
    }

    public void setEditFracasWoReverse(String editFracasWoReverse) {
        this.editFracasWoReverse = editFracasWoReverse;
    }

    public String getEditDateRespRecWoReverse() {
        return editDateRespRecWoReverse;
    }

    public void setEditDateRespRecWoReverse(String editDateRespRecWoReverse) {
        this.editDateRespRecWoReverse = editDateRespRecWoReverse;
    }

    public String getEditDateRespDueWoReverse() {
        return editDateRespDueWoReverse;
    }

    public void setEditDateRespDueWoReverse(String editDateRespDueWoReverse) {
        this.editDateRespDueWoReverse = editDateRespDueWoReverse;
    }

    public String getEditDateExtendedWoReverse() {
        return editDateExtendedWoReverse;
    }

    public void setEditDateExtendedWoReverse(String editDateExtendedWoReverse) {
        this.editDateExtendedWoReverse = editDateExtendedWoReverse;
    }

    public String getEditCaPriorityWoReverse() {
        return editCaPriorityWoReverse;
    }

    public void setEditCaPriorityWoReverse(String editCaPriorityWoReverse) {
        this.editCaPriorityWoReverse = editCaPriorityWoReverse;
    }

    public String getEditAssocPartsWoReverse() {
        return editAssocPartsWoReverse;
    }

    public void setEditAssocPartsWoReverse(String editAssocPartsWoReverse) {
        this.editAssocPartsWoReverse = editAssocPartsWoReverse;
    }

    public String getEditCustDueDateWoReverse() {
        return editCustDueDateWoReverse;
    }

    public void setEditCustDueDateWoReverse(String editCustDueDateWoReverse) {
        this.editCustDueDateWoReverse = editCustDueDateWoReverse;
    }

    public String getEditDateSubCustWoReverse() {
        return editDateSubCustWoReverse;
    }

    public void setEditDateSubCustWoReverse(String editDateSubCustWoReverse) {
        this.editDateSubCustWoReverse = editDateSubCustWoReverse;
    }

    public String getEditProjContWoReverse() {
        return editProjContWoReverse;
    }

    public void setEditProjContWoReverse(String editProjContWoReverse) {
        this.editProjContWoReverse = editProjContWoReverse;
    }

    public String getEditPopupWoReverseId() {
        return editPopupWoReverseId;
    }

    public void setEditPopupWoReverseId(String editPopupWoReverseId) {
        this.editPopupWoReverseId = editPopupWoReverseId;
    }

    public String getEditCatOnDiscrepTab() {
        return editCatOnDiscrepTab;
    }

    public void setEditCatOnDiscrepTab(String editCatOnDiscrepTab) {
        this.editCatOnDiscrepTab = editCatOnDiscrepTab;
    }

    public String getEditProcessOnDiscrepTab() {
        return editProcessOnDiscrepTab;
    }

    public void setEditProcessOnDiscrepTab(String editProcessOnDiscrepTab) {
        this.editProcessOnDiscrepTab = editProcessOnDiscrepTab;
    }

    public String getEditDefLocOnDiscrepTab() {
        return editDefLocOnDiscrepTab;
    }

    public void setEditDefLocOnDiscrepTab(String editDefLocOnDiscrepTab) {
        this.editDefLocOnDiscrepTab = editDefLocOnDiscrepTab;
    }

    public String getEditDiscDescOnDiscrepTab() {
        return editDiscDescOnDiscrepTab;
    }

    public void setEditDiscDescOnDiscrepTab(String editDiscDescOnDiscrepTab) {
        this.editDiscDescOnDiscrepTab = editDiscDescOnDiscrepTab;
    }

    public String getEditPopupWoReverseDisc() {
        return editPopupWoReverseDisc;
    }

    public void setEditPopupWoReverseDisc(String editPopupWoReverseDisc) {
        this.editPopupWoReverseDisc = editPopupWoReverseDisc;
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

    public String getEditPopupWoReverseWca() {
        return editPopupWoReverseWca;
    }

    public void setEditPopupWoReverseWca(String editPopupWoReverseWca) {
        this.editPopupWoReverseWca = editPopupWoReverseWca;
    }

    public String getEditFlwCommOnFlwTab() {
        return editFlwCommOnFlwTab;
    }

    public void setEditFlwCommOnFlwTab(String editFlwCommOnFlwTab) {
        this.editFlwCommOnFlwTab = editFlwCommOnFlwTab;
    }

    public String getEditDateActDueOnFlwTab() {
        return editDateActDueOnFlwTab;
    }

    public void setEditDateActDueOnFlwTab(String editDateActDueOnFlwTab) {
        this.editDateActDueOnFlwTab = editDateActDueOnFlwTab;
    }

    public String getEditDateEffOnFlwTab() {
        return editDateEffOnFlwTab;
    }

    public void setEditDateEffOnFlwTab(String editDateEffOnFlwTab) {
        this.editDateEffOnFlwTab = editDateEffOnFlwTab;
    }

    public String getEditQtyEffOnFlwTab() {
        return editQtyEffOnFlwTab;
    }

    public void setEditQtyEffOnFlwTab(String editQtyEffOnFlwTab) {
        this.editQtyEffOnFlwTab = editQtyEffOnFlwTab;
    }

    public String getEditUnitEffOnFlwTab() {
        return editUnitEffOnFlwTab;
    }

    public void setEditUnitEffOnFlwTab(String editUnitEffOnFlwTab) {
        this.editUnitEffOnFlwTab = editUnitEffOnFlwTab;
    }

    public String getEditPopupWoReverseFlw() {
        return editPopupWoReverseFlw;
    }

    public void setEditPopupWoReverseFlw(String editPopupWoReverseFlw) {
        this.editPopupWoReverseFlw = editPopupWoReverseFlw;
    }

    public String getActivateParallelEmails() {
        return activateParallelEmails;
    }

    public void setActivateParallelEmails(String activateParallelEmails) {
        this.activateParallelEmails = activateParallelEmails;
    }

    public String getEditPrevDescOnCauseTab() {
        return editPrevDescOnCauseTab;
    }

    public void setEditPrevDescOnCauseTab(String editPrevDescOnCauseTab) {
        this.editPrevDescOnCauseTab = editPrevDescOnCauseTab;
    }

    public String getCustDueDateValidate() {
        return custDueDateValidate;
    }

    public void setCustDueDateValidate(String custDueDateValidate) {
        this.custDueDateValidate = custDueDateValidate;
    }

    public String getDateSubmitToCustValidate() {
        return dateSubmitToCustValidate;
    }

    public void setDateSubmitToCustValidate(String dateSubmitToCustValidate) {
        this.dateSubmitToCustValidate = dateSubmitToCustValidate;
    }

    public String getConsolidateTaskPlan() {
        return consolidateTaskPlan;
    }

    public void setConsolidateTaskPlan(String consolidateTaskPlan) {
        this.consolidateTaskPlan = consolidateTaskPlan;
    }

    public String getRestrictCls() {
        return restrictCls;
    }

    public void setRestrictCls(String restrictCls) {
        this.restrictCls = restrictCls;
    }

    public String getDisableTaskPlan() {
        return disableTaskPlan;
    }

    public void setDisableTaskPlan(String disableTaskPlan) {
        this.disableTaskPlan = disableTaskPlan;
    }

    public String getAllowTypeEditTaskPlanReq() {
        return allowTypeEditTaskPlanReq;
    }

    public void setAllowTypeEditTaskPlanReq(String allowTypeEditTaskPlanReq) {
        this.allowTypeEditTaskPlanReq = allowTypeEditTaskPlanReq;
    }

    public String getUseProjectToProgram() {
        return useProjectToProgram;
    }

    public void setUseProjectToProgram(String useProjectToProgram) {
        this.useProjectToProgram = useProjectToProgram;
    }

    public String getUseRiskAssessment() {
        return useRiskAssessment;
    }

    public void setUseRiskAssessment(String useRiskAssessment) {
        this.useRiskAssessment = useRiskAssessment;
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

    public Long getCaTypePk() {
        return caTypePk;
    }

    public void setCaTypePk(Long caTypePk) {
        this.caTypePk = caTypePk;
    }

    public String getMustEnterEffectivenessText() {
        return mustEnterEffectivenessText;
    }

    public void setMustEnterEffectivenessText(String mustEnterEffectivenessText) {
        this.mustEnterEffectivenessText = mustEnterEffectivenessText;
    }

    public String getEditTaskPlanDateComplete() {
        return editTaskPlanDateComplete;
    }

    public void setEditTaskPlanDateComplete(String editTaskPlanDateComplete) {
        this.editTaskPlanDateComplete = editTaskPlanDateComplete;
    }

    public String getLimitReassignToAuthor() {
        return limitReassignToAuthor;
    }

    public void setLimitReassignToAuthor(String limitReassignToAuthor) {
        this.limitReassignToAuthor = limitReassignToAuthor;
    }

    public String getCalcWflDueWithDefFlwDays() {
        return calcWflDueWithDefFlwDays;
    }

    public void setCalcWflDueWithDefFlwDays(String calcWflDueWithDefFlwDays) {
        this.calcWflDueWithDefFlwDays = calcWflDueWithDefFlwDays;
    }

    public String getSubtierSupplierValidate() {
        return subtierSupplierValidate;
    }

    public void setSubtierSupplierValidate(String subtierSupplierValidate) {
        this.subtierSupplierValidate = subtierSupplierValidate;
    }

    public String getUseEmailForCa() {
        return useEmailForCa;
    }

    public void setUseEmailForCa(String useEmailForCa) {
        this.useEmailForCa = useEmailForCa;
    }

    public String getNotiTempltWarnUser() {
        return notiTempltWarnUser;
    }

    public void setNotiTempltWarnUser(String notiTempltWarnUser) {
        this.notiTempltWarnUser = notiTempltWarnUser;
    }

    public String getNotiTempltReassigned() {
        return notiTempltReassigned;
    }

    public void setNotiTempltReassigned(String notiTempltReassigned) {
        this.notiTempltReassigned = notiTempltReassigned;
    }

    public String getNotiTempltEscalation() {
        return notiTempltEscalation;
    }

    public void setNotiTempltEscalation(String notiTempltEscalation) {
        this.notiTempltEscalation = notiTempltEscalation;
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

    public String getNotiTempltAssigned() {
        return notiTempltAssigned;
    }

    public void setNotiTempltAssigned(String notiTempltAssigned) {
        this.notiTempltAssigned = notiTempltAssigned;
    }

    public Long getDfltEffectivenessDays() {
        return dfltEffectivenessDays;
    }

    public void setDfltEffectivenessDays(Long dfltEffectivenessDays) {
        this.dfltEffectivenessDays = dfltEffectivenessDays;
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

    public String getUseDateEffectivenessDue() {
        return useDateEffectivenessDue;
    }

    public void setUseDateEffectivenessDue(String useDateEffectivenessDue) {
        this.useDateEffectivenessDue = useDateEffectivenessDue;
    }

    public String getRequireCommentOnDateExtended() {
        return requireCommentOnDateExtended;
    }

    public void setRequireCommentOnDateExtended(String requireCommentOnDateExtended) {
        this.requireCommentOnDateExtended = requireCommentOnDateExtended;
    }
}
