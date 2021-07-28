// LINT_TAG E83C3EF9A2B584FE7FEADA12F63C6CF1B2B5228514CC363FD96BBB82A4CFD596

package com.tiptech.tipqadatamodel.domain;


import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;

public class RskType extends DomainBase {
    private long rskTypePk;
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
    private String alwVdFromWfl;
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
    private String sendTaskEmailApproved;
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
    private String sendTaskEmailPrior;
    private String notifiTempltTaskCompleted;
    private Long commentsMtsn;
    private long attachmentGrp;
    private String forceRskSummary;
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
    private String flwAssignmnt;
    private String allowRskInSrRpt;
    private String calcRespWWrkday;
    private String appliesToSr;
    private String lockPriorityFld;
    private String useRskToCc;
    private String useRskToCa;
    private String editOwnerWoReverse;
    private String frcDsplyRskPop;
    private String frcCmpltRskPop;
    private String rskShowRskDesc;
    private String rskShowCcDesc;
    private String frcDsplyDisPop;
    private String frcCmpltDisPop;
    private String frcDsplyFlwPop;
    private String frcCmpltFlwPop;
    private long typeIdnPopup;
    private String frcDsplyIdnPop;
    private String frcCmpltIdnPop;
    private String printRskPopup;
    private String printDisPopup;
    private String printFlwPopup;
    private String printIdnPopup;
    private String alwIdentEdit;
    private String lockRskLotQty;
    private String lockRskQtyInsp;
    private String lockRskQtyNc;
    private String useRskToCategory;
    private String autoAssignAuthorWfl;
    private String factryCdValidate;
    private String locationValidate;
    private String fillCcWca;
    private String fillRskWca;
    private String activateTaskPlanningDis;
    private String mustCompleteAssignTo;
    private String wcaAssignmntCc;
    private String rskTypeClass;
    private String mustEnterRskDesc;
    private String appliesToPs;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateModified;
    private String whoModified;
    private Long typeOrder;
    private String autoAssignAuthorWa;
    private String autoAssignAuthorWcl;
    private String useEmailForRsk;
    private String useRskToStdText;
    private String mustEnterPaDesc;
    private String forceProcessDis;
    private String fillPcNew;
    private String fillCatNew;
    private String wcValidate;
    private String lockWorkCntrFld;
    private String lockCategoryFld;
    private String lockProcessFld;
    private String validateFracasIdentifier;
    private String useDateResponseReceived;
    private String mustEnterDiscrepancyDesc;
    private String typeStyle;
    private String emergencyResponse;
    private String containment;
    private String effectiveness;
    private String allowPopupPrinting;
    private String mustEnterCauseDesc;
    private String mustEnterContainmentText;
    private String allowPortalViewWoCause;
    private String priorityRatingValidate;
    private String forceRskDateIdentified;
    private String requireRsknumber;
    private String useRskToProcess;
    private String useRskTypeToFactory;
    private String activateFirstPass;
    private String lockWorkSupervisorFld;
    private String workSupervisorValidate;
    private String ignorePredecessor;
    private String lockDateCreated;
    private String reqFollowupComment;
    private String reqFollowupCommentTask;
    private String promptDateExtendedComment;
    private String requireDateExtendedComment;
    private String useRskToDefectLocation;
    private String forceLotQty;
    private String forceInspectQty;
    private String forceNcQty;
    private String categoryValidate;
    private String processValidate;
    private String forceCostOfQuality;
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
    private String custRskNumberValidate;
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
    private String lockLocationFld;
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
    private String editRskPriorityWoReverse;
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
    private String editRskOnCauseTab;
    private String editRskDescOnCauseTab;
    private String editPopupWoReverseWca;
    private String editFlwCommOnFlwTab;
    private String editDateActDueOnFlwTab;
    private String editDateEffOnFlwTab;
    private String editQtyEffOnFlwTab;
    private String editUnitEffOnFlwTab;
    private String editPopupWoReverseFlw;
    private String editPrevDescOnCauseTab;
    private String custDueDateValidate;
    private String dateSubmitToCustValidate;
    private String consolidateTaskPlan;
    private String disableTaskPlan;
    private String allowTypeEditTaskPlanReq;
    private String useProjectToProgram;
    private String useRiskAssessment;
    private String editLocationCodeWoReverse;
    private String enableApprovalRelation;
    private String mustEnterEffectivenessText;
    private String calcWflDueWithDefFlwDays;
    private String subtierSupplierValidate;
    private String statusForTaskEmail;
    private Long riskPriorityMedThres;
    private Long riskPriorityHighThres;
    private Long riskPriorityExtrThres;
    private String riskPriorityLowColor;
    private String riskPriorityMedColor;
    private String riskPriorityHighColor;
    private String riskPriorityExtrColor;
    private String riskPriorityLowCaReq;
    private String riskPriorityMedCaReq;
    private String riskPriorityHighCaReq;
    private String riskPriorityExtrCaReq;
    private String limitTaskPlanComplete;
    private Long specifiedRpn;
    private String riskEvaluationAcceptable;
    private String riskEvaluationTolerable;
    private String riskEvaluationUndesirable;
    private String riskEvaluationIntolerable;
    private String riskEvaluationRare;
    private String riskEvaluationImprobable;
    private String riskEvaluationPossible;
    private String riskEvaluationProbable;
    private String reqAllLinkedCaCls;
    private String alwTaskPlanCompleteWoCa;
    private String reqClsCaForTaskPlanComp;
    private String transferTextForCa;
    private String useRskTypeToCaTypeRel;
    private Long riskEvalAcceptable;
    private Long riskEvalTolerable;
    private Long riskEvalUndesirable;
    private Long riskEvalIntolerable;
    private Long riskEvalRare;
    private Long riskEvalImprobable;
    private Long riskEvalPossible;
    private Long riskEvalProbable;
    private Long riskPrioritySpecRatio;

    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date nextRunDate;

    public String getCustDueDateValidate() {
        return custDueDateValidate;
    }

    public void setCustDueDateValidate(String custDueDateValidate) {
        this.custDueDateValidate = custDueDateValidate;
    }

    public String getSendTaskEmailApproved() {
        return sendTaskEmailApproved;
    }

    public void setSendTaskEmailApproved(String sendTaskEmailApproved) {
        this.sendTaskEmailApproved = sendTaskEmailApproved;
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

    public String getCustRskNumberValidate() {
        return custRskNumberValidate;
    }

    public void setCustRskNumberValidate(String custRskNumberValidate) {
        this.custRskNumberValidate = custRskNumberValidate;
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

    public String getMustEnterEffectivenessText() {
        return mustEnterEffectivenessText;
    }

    public void setMustEnterEffectivenessText(String mustEnterEffectivenessText) {
        this.mustEnterEffectivenessText = mustEnterEffectivenessText;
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

    public String getStatusForTaskEmail() {
        return statusForTaskEmail;
    }

    public void setStatusForTaskEmail(String statusForTaskEmail) {
        this.statusForTaskEmail = statusForTaskEmail;
    }

    public String getEditPrevDescOnCauseTab() {
        return editPrevDescOnCauseTab;
    }

    public void setEditPrevDescOnCauseTab(String editPrevDescOnCauseTab) {
        this.editPrevDescOnCauseTab = editPrevDescOnCauseTab;
    }

    public String getEditRskDescOnCauseTab() {
        return editRskDescOnCauseTab;
    }

    public void setEditRskDescOnCauseTab(String editRskDescOnCauseTab) {
        this.editRskDescOnCauseTab = editRskDescOnCauseTab;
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

    public String getFrcDsplyRskPop() {
        return frcDsplyRskPop;
    }

    public void setFrcDsplyRskPop(String frcDsplyRskPop) {
        this.frcDsplyRskPop = frcDsplyRskPop;
    }

    public String getFrcCmpltRskPop() {
        return frcCmpltRskPop;
    }

    public void setFrcCmpltRskPop(String frcCmpltRskPop) {
        this.frcCmpltRskPop = frcCmpltRskPop;
    }

    public String getForceRskDateIdentified() {
        return forceRskDateIdentified;
    }

    public void setForceRskDateIdentified(String forceRskDateIdentified) {
        this.forceRskDateIdentified = forceRskDateIdentified;
    }

    public String getEditRskPriorityWoReverse() {
        return editRskPriorityWoReverse;
    }

    public void setEditRskPriorityWoReverse(String editRskPriorityWoReverse) {
        this.editRskPriorityWoReverse = editRskPriorityWoReverse;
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

    public String getEditRskOnCauseTab() {
        return editRskOnCauseTab;
    }

    public void setEditRskOnCauseTab(String editRskOnCauseTab) {
        this.editRskOnCauseTab = editRskOnCauseTab;
    }

    public String getEditSummaryWoReverse() {
        return editSummaryWoReverse;
    }

    public void setEditSummaryWoReverse(String editSummaryWoReverse) {
        this.editSummaryWoReverse = editSummaryWoReverse;
    }

    public String getLockLocationFld() {
        return lockLocationFld;
    }

    public void setLockLocationFld(String lockLocationFld) {
        this.lockLocationFld = lockLocationFld;
    }

    public String getEditSupplierWoReverse() {
        return editSupplierWoReverse;
    }

    public void setEditSupplierWoReverse(String editSupplierWoReverse) {
        this.editSupplierWoReverse = editSupplierWoReverse;
    }

    public String getLockHumanFactorCategory() {
        return lockHumanFactorCategory;
    }

    public void setLockHumanFactorCategory(String lockHumanFactorCategory) {
        this.lockHumanFactorCategory = lockHumanFactorCategory;
    }

    public String getValidateHumanFactorCategory() {
        return validateHumanFactorCategory;
    }

    public void setValidateHumanFactorCategory(String validateHumanFactorCategory) {
        this.validateHumanFactorCategory = validateHumanFactorCategory;
    }

    public String getActivateHumanFactor() {
        return activateHumanFactor;
    }

    public void setActivateHumanFactor(String activateHumanFactor) {
        this.activateHumanFactor = activateHumanFactor;
    }

    public String getLockDefLocFld() {
        return lockDefLocFld;
    }

    public void setLockDefLocFld(String lockDefLocFld) {
        this.lockDefLocFld = lockDefLocFld;
    }

    public String getDefLocValidate() {
        return defLocValidate;
    }

    public void setDefLocValidate(String defLocValidate) {
        this.defLocValidate = defLocValidate;
    }

    public String getForceDateActionDue() {
        return forceDateActionDue;
    }

    public void setForceDateActionDue(String forceDateActionDue) {
        this.forceDateActionDue = forceDateActionDue;
    }

    public String getSalesOrdLineNumValidate() {
        return salesOrdLineNumValidate;
    }

    public void setSalesOrdLineNumValidate(String salesOrdLineNumValidate) {
        this.salesOrdLineNumValidate = salesOrdLineNumValidate;
    }

    public String getSalesOrdNumValidate() {
        return salesOrdNumValidate;
    }

    public void setSalesOrdNumValidate(String salesOrdNumValidate) {
        this.salesOrdNumValidate = salesOrdNumValidate;
    }

    public String getQuantityValidate() {
        return quantityValidate;
    }

    public void setQuantityValidate(String quantityValidate) {
        this.quantityValidate = quantityValidate;
    }

    public String getCostValidate() {
        return costValidate;
    }

    public void setCostValidate(String costValidate) {
        this.costValidate = costValidate;
    }

    public String getPartCriticalityValidate() {
        return partCriticalityValidate;
    }

    public void setPartCriticalityValidate(String partCriticalityValidate) {
        this.partCriticalityValidate = partCriticalityValidate;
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

    public String getDrawingRevValidate() {
        return drawingRevValidate;
    }

    public void setDrawingRevValidate(String drawingRevValidate) {
        this.drawingRevValidate = drawingRevValidate;
    }

    public String getDrawingNumValidate() {
        return drawingNumValidate;
    }

    public void setDrawingNumValidate(String drawingNumValidate) {
        this.drawingNumValidate = drawingNumValidate;
    }

    public String getWoValidate() {
        return woValidate;
    }

    public void setWoValidate(String woValidate) {
        this.woValidate = woValidate;
    }

    public String getSupplierPartValidate() {
        return supplierPartValidate;
    }

    public void setSupplierPartValidate(String supplierPartValidate) {
        this.supplierPartValidate = supplierPartValidate;
    }

    public String getBuyerValidate() {
        return buyerValidate;
    }

    public void setBuyerValidate(String buyerValidate) {
        this.buyerValidate = buyerValidate;
    }

    public String getSiteCodeValidate() {
        return siteCodeValidate;
    }

    public void setSiteCodeValidate(String siteCodeValidate) {
        this.siteCodeValidate = siteCodeValidate;
    }

    public String getManPartNumValidate() {
        return manPartNumValidate;
    }

    public void setManPartNumValidate(String manPartNumValidate) {
        this.manPartNumValidate = manPartNumValidate;
    }

    public String getProductSubGroupValidate() {
        return productSubGroupValidate;
    }

    public void setProductSubGroupValidate(String productSubGroupValidate) {
        this.productSubGroupValidate = productSubGroupValidate;
    }

    public String getProductGroupValidate() {
        return productGroupValidate;
    }

    public void setProductGroupValidate(String productGroupValidate) {
        this.productGroupValidate = productGroupValidate;
    }

    public String getPlannerValidate() {
        return plannerValidate;
    }

    public void setPlannerValidate(String plannerValidate) {
        this.plannerValidate = plannerValidate;
    }

    public String getMslLevelValidate() {
        return mslLevelValidate;
    }

    public void setMslLevelValidate(String mslLevelValidate) {
        this.mslLevelValidate = mslLevelValidate;
    }

    public String getForceCostOfQuality() {
        return forceCostOfQuality;
    }

    public void setForceCostOfQuality(String forceCostOfQuality) {
        this.forceCostOfQuality = forceCostOfQuality;
    }

    public String getProcessValidate() {
        return processValidate;
    }

    public void setProcessValidate(String processValidate) {
        this.processValidate = processValidate;
    }

    public String getCategoryValidate() {
        return categoryValidate;
    }

    public void setCategoryValidate(String categoryValidate) {
        this.categoryValidate = categoryValidate;
    }

    public String getForceNcQty() {
        return forceNcQty;
    }

    public void setForceNcQty(String forceNcQty) {
        this.forceNcQty = forceNcQty;
    }

    public String getForceInspectQty() {
        return forceInspectQty;
    }

    public void setForceInspectQty(String forceInspectQty) {
        this.forceInspectQty = forceInspectQty;
    }

    public String getForceLotQty() {
        return forceLotQty;
    }

    public void setForceLotQty(String forceLotQty) {
        this.forceLotQty = forceLotQty;
    }

    public String getUseRskToDefectLocation() {
        return useRskToDefectLocation;
    }

    public void setUseRskToDefectLocation(String useRskToDefectLocation) {
        this.useRskToDefectLocation = useRskToDefectLocation;
    }

    public String getRequireDateExtendedComment() {
        return requireDateExtendedComment;
    }

    public void setRequireDateExtendedComment(String requireDateExtendedComment) {
        this.requireDateExtendedComment = requireDateExtendedComment;
    }

    public String getPromptDateExtendedComment() {
        return promptDateExtendedComment;
    }

    public void setPromptDateExtendedComment(String promptDateExtendedComment) {
        this.promptDateExtendedComment = promptDateExtendedComment;
    }

    public String getReqFollowupCommentTask() {
        return reqFollowupCommentTask;
    }

    public void setReqFollowupCommentTask(String reqFollowupCommentTask) {
        this.reqFollowupCommentTask = reqFollowupCommentTask;
    }

    public String getReqFollowupComment() {
        return reqFollowupComment;
    }

    public void setReqFollowupComment(String reqFollowupComment) {
        this.reqFollowupComment = reqFollowupComment;
    }

    public String getLockDateCreated() {
        return lockDateCreated;
    }

    public void setLockDateCreated(String lockDateCreated) {
        this.lockDateCreated = lockDateCreated;
    }

    public String getIgnorePredecessor() {
        return ignorePredecessor;
    }

    public void setIgnorePredecessor(String ignorePredecessor) {
        this.ignorePredecessor = ignorePredecessor;
    }

    public String getWorkSupervisorValidate() {
        return workSupervisorValidate;
    }

    public void setWorkSupervisorValidate(String workSupervisorValidate) {
        this.workSupervisorValidate = workSupervisorValidate;
    }

    public String getLockWorkSupervisorFld() {
        return lockWorkSupervisorFld;
    }

    public void setLockWorkSupervisorFld(String lockWorkSupervisorFld) {
        this.lockWorkSupervisorFld = lockWorkSupervisorFld;
    }

    public String getActivateFirstPass() {
        return activateFirstPass;
    }

    public void setActivateFirstPass(String activateFirstPass) {
        this.activateFirstPass = activateFirstPass;
    }

    public String getUseRskTypeToFactory() {
        return useRskTypeToFactory;
    }

    public void setUseRskTypeToFactory(String useRskTypeToFactory) {
        this.useRskTypeToFactory = useRskTypeToFactory;
    }

    public String getUseRskToProcess() {
        return useRskToProcess;
    }

    public void setUseRskToProcess(String useRskToProcess) {
        this.useRskToProcess = useRskToProcess;
    }

    public String getRequireRsknumber() {
        return requireRsknumber;
    }

    public void setRequireRsknumber(String requireRsknumber) {
        this.requireRsknumber = requireRsknumber;
    }

    public String getPriorityRatingValidate() {
        return priorityRatingValidate;
    }

    public void setPriorityRatingValidate(String priorityRatingValidate) {
        this.priorityRatingValidate = priorityRatingValidate;
    }

    public String getAllowPortalViewWoCause() {
        return allowPortalViewWoCause;
    }

    public void setAllowPortalViewWoCause(String allowPortalViewWoCause) {
        this.allowPortalViewWoCause = allowPortalViewWoCause;
    }

    public String getMustEnterContainmentText() {
        return mustEnterContainmentText;
    }

    public void setMustEnterContainmentText(String mustEnterContainmentText) {
        this.mustEnterContainmentText = mustEnterContainmentText;
    }

    public String getMustEnterCauseDesc() {
        return mustEnterCauseDesc;
    }

    public void setMustEnterCauseDesc(String mustEnterCauseDesc) {
        this.mustEnterCauseDesc = mustEnterCauseDesc;
    }

    public String getAllowPopupPrinting() {
        return allowPopupPrinting;
    }

    public void setAllowPopupPrinting(String allowPopupPrinting) {
        this.allowPopupPrinting = allowPopupPrinting;
    }

    public String getEffectiveness() {
        return effectiveness;
    }

    public void setEffectiveness(String effectiveness) {
        this.effectiveness = effectiveness;
    }

    public String getContainment() {
        return containment;
    }

    public void setContainment(String containment) {
        this.containment = containment;
    }

    public String getEmergencyResponse() {
        return emergencyResponse;
    }

    public void setEmergencyResponse(String emergencyResponse) {
        this.emergencyResponse = emergencyResponse;
    }

    public long getTypeIdnPopup() {
        return typeIdnPopup;
    }

    public void setTypeIdnPopup(long typeIdnPopup) {
        this.typeIdnPopup = typeIdnPopup;
    }

    public String getTypeStyle() {
        return typeStyle;
    }

    public void setTypeStyle(String typeStyle) {
        this.typeStyle = typeStyle;
    }

    public String getMustEnterDiscrepancyDesc() {
        return mustEnterDiscrepancyDesc;
    }

    public void setMustEnterDiscrepancyDesc(String mustEnterDiscrepancyDesc) {
        this.mustEnterDiscrepancyDesc = mustEnterDiscrepancyDesc;
    }

    public String getUseDateResponseReceived() {
        return useDateResponseReceived;
    }

    public void setUseDateResponseReceived(String useDateResponseReceived) {
        this.useDateResponseReceived = useDateResponseReceived;
    }

    public String getValidateFracasIdentifier() {
        return validateFracasIdentifier;
    }

    public void setValidateFracasIdentifier(String validateFracasIdentifier) {
        this.validateFracasIdentifier = validateFracasIdentifier;
    }

    public String getLockProcessFld() {
        return lockProcessFld;
    }

    public void setLockProcessFld(String lockProcessFld) {
        this.lockProcessFld = lockProcessFld;
    }

    public String getLockCategoryFld() {
        return lockCategoryFld;
    }

    public void setLockCategoryFld(String lockCategoryFld) {
        this.lockCategoryFld = lockCategoryFld;
    }

    public String getLockWorkCntrFld() {
        return lockWorkCntrFld;
    }

    public void setLockWorkCntrFld(String lockWorkCntrFld) {
        this.lockWorkCntrFld = lockWorkCntrFld;
    }

    public String getWcValidate() {
        return wcValidate;
    }

    public void setWcValidate(String wcValidate) {
        this.wcValidate = wcValidate;
    }

    public String getAppliesToPs() {
        return appliesToPs;
    }

    public void setAppliesToPs(String appliesToPs) {
        this.appliesToPs = appliesToPs;
    }

    public String getFillCatNew() {
        return fillCatNew;
    }

    public void setFillCatNew(String fillCatNew) {
        this.fillCatNew = fillCatNew;
    }

    public String getFillPcNew() {
        return fillPcNew;
    }

    public void setFillPcNew(String fillPcNew) {
        this.fillPcNew = fillPcNew;
    }

    public String getForceProcessDis() {
        return forceProcessDis;
    }

    public void setForceProcessDis(String forceProcessDis) {
        this.forceProcessDis = forceProcessDis;
    }

    public String getMustEnterPaDesc() {
        return mustEnterPaDesc;
    }

    public void setMustEnterPaDesc(String mustEnterPaDesc) {
        this.mustEnterPaDesc = mustEnterPaDesc;
    }

    public String getMustEnterRskDesc() {
        return mustEnterRskDesc;
    }

    public void setMustEnterRskDesc(String mustEnterRskDesc) {
        this.mustEnterRskDesc = mustEnterRskDesc;
    }

    public String getRskTypeClass() {
        return rskTypeClass;
    }

    public void setRskTypeClass(String rskTypeClass) {
        this.rskTypeClass = rskTypeClass;
    }

    public String getWcaAssignmntCc() {
        return wcaAssignmntCc;
    }

    public void setWcaAssignmntCc(String wcaAssignmntCc) {
        this.wcaAssignmntCc = wcaAssignmntCc;
    }

    public String getMustCompleteAssignTo() {
        return mustCompleteAssignTo;
    }

    public void setMustCompleteAssignTo(String mustCompleteAssignTo) {
        this.mustCompleteAssignTo = mustCompleteAssignTo;
    }
    public String getActivateTaskPlanningDis() {
        return activateTaskPlanningDis;
    }

    public void setActivateTaskPlanningDis(String activateTaskPlanningDis) {
        this.activateTaskPlanningDis = activateTaskPlanningDis;
    }

    public String getFillRskWca() {
        return fillRskWca;
    }

    public void setFillRskWca(String fillRskWca) {
        this.fillRskWca = fillRskWca;
    }

    public String getFillCcWca() {
        return fillCcWca;
    }

    public void setFillCcWca(String fillCcWca) {
        this.fillCcWca = fillCcWca;
    }

    public String getLocationValidate() {
        return locationValidate;
    }

    public void setLocationValidate(String locationValidate) {
        this.locationValidate = locationValidate;
    }

    public String getFactryCdValidate() {
        return factryCdValidate;
    }

    public void setFactryCdValidate(String factryCdValidate) {
        this.factryCdValidate = factryCdValidate;
    }

    public String getAutoAssignAuthorWfl() {
        return autoAssignAuthorWfl;
    }

    public void setAutoAssignAuthorWfl(String autoAssignAuthorWfl) {
        this.autoAssignAuthorWfl = autoAssignAuthorWfl;
    }

    public String getUseRskToCategory() {
        return useRskToCategory;
    }

    public void setUseRskToCategory(String useRskToCategory) {
        this.useRskToCategory = useRskToCategory;
    }

    public String getLockRskQtyNc() {
        return lockRskQtyNc;
    }

    public void setLockRskQtyNc(String lockRskQtyNc) {
        this.lockRskQtyNc = lockRskQtyNc;
    }

    public String getLockRskQtyInsp() {
        return lockRskQtyInsp;
    }

    public void setLockRskQtyInsp(String lockRskQtyInsp) {
        this.lockRskQtyInsp = lockRskQtyInsp;
    }

    public String getLockRskLotQty() {
        return lockRskLotQty;
    }

    public void setLockRskLotQty(String lockRskLotQty) {
        this.lockRskLotQty = lockRskLotQty;
    }

    public String getAlwIdentEdit() {
        return alwIdentEdit;
    }

    public void setAlwIdentEdit(String alwIdentEdit) {
        this.alwIdentEdit = alwIdentEdit;
    }

    public String getPrintIdnPopup() {
        return printIdnPopup;
    }

    public void setPrintIdnPopup(String printIdnPopup) {
        this.printIdnPopup = printIdnPopup;
    }

    public String getPrintFlwPopup() {
        return printFlwPopup;
    }

    public void setPrintFlwPopup(String printFlwPopup) {
        this.printFlwPopup = printFlwPopup;
    }

    public String getPrintDisPopup() {
        return printDisPopup;
    }

    public void setPrintDisPopup(String printDisPopup) {
        this.printDisPopup = printDisPopup;
    }

    public String getPrintRskPopup() {
        return printRskPopup;
    }

    public void setPrintRskPopup(String printRskPopup) {
        this.printRskPopup = printRskPopup;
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

    public String getFrcCmpltFlwPop() {
        return frcCmpltFlwPop;
    }

    public void setFrcCmpltFlwPop(String frcCmpltFlwPop) {
        this.frcCmpltFlwPop = frcCmpltFlwPop;
    }

    public String getFrcDsplyFlwPop() {
        return frcDsplyFlwPop;
    }

    public void setFrcDsplyFlwPop(String frcDsplyFlwPop) {
        this.frcDsplyFlwPop = frcDsplyFlwPop;
    }

    public String getFrcCmpltDisPop() {
        return frcCmpltDisPop;
    }

    public void setFrcCmpltDisPop(String frcCmpltDisPop) {
        this.frcCmpltDisPop = frcCmpltDisPop;
    }

    public String getFrcDsplyDisPop() {
        return frcDsplyDisPop;
    }

    public void setFrcDsplyDisPop(String frcDsplyDisPop) {
        this.frcDsplyDisPop = frcDsplyDisPop;
    }

    public String getRskShowRskDesc() {
        return rskShowRskDesc;
    }

    public String getRskShowCcDesc() {
        return rskShowCcDesc;
    }

    public void setRskShowCcDesc(String rskShowCcDesc) {
        this.rskShowCcDesc = rskShowCcDesc;
    }

    public void setRskShowRskDesc(String rskShowRskDesc) {
        this.rskShowRskDesc = rskShowRskDesc;
    }

    public String getEditOwnerWoReverse() {
        return editOwnerWoReverse;
    }

    public void setEditOwnerWoReverse(String editOwnerWoReverse) {
        this.editOwnerWoReverse = editOwnerWoReverse;
    }

    public String getUseRskToCa() {
        return useRskToCa;
    }

    public void setUseRskToCa(String useRskToCa) {
        this.useRskToCa = useRskToCa;
    }

    public String getUseRskToCc() {
        return useRskToCc;
    }

    public void setUseRskToCc(String useRskToCc) {
        this.useRskToCc = useRskToCc;
    }

    public String getLockPriorityFld() {
        return lockPriorityFld;
    }

    public void setLockPriorityFld(String lockPriorityFld) {
        this.lockPriorityFld = lockPriorityFld;
    }

    public long getRskTypePk() {
        return rskTypePk;
    }

    public void setRskTypePk(long rskTypePk) {
        this.rskTypePk = rskTypePk;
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

    public String getFlwAssignmnt() {
        return flwAssignmnt;
    }

    public void setFlwAssignmnt(String flwAssignmnt) {
        this.flwAssignmnt = flwAssignmnt;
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

    public String getSendTaskEmailPrior() {
        return sendTaskEmailPrior;
    }

    public void setSendTaskEmailPrior(String sendTaskEmailPrior) {
        this.sendTaskEmailPrior = sendTaskEmailPrior;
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

    public String getForceRskSummary() {
        return forceRskSummary;
    }

    public void setForceRskSummary(String forceRskSummary) {
        this.forceRskSummary = forceRskSummary;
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

    public String getUseEmailForRsk() {
        return useEmailForRsk;
    }

    public void setUseEmailForRsk(String useEmailForRsk) {
        this.useEmailForRsk = useEmailForRsk;
    }

    public String getUseRskToStdText() {
        return useRskToStdText;
    }

    public void setUseRskToStdText(String useRskToStdText) {
        this.useRskToStdText = useRskToStdText;
    }

    public Date getNextRunDate() {
        return nextRunDate;
    }

    public void setNextRunDate(Date nextRunDate) {
        this.nextRunDate = nextRunDate;
    }

    public String getAlwVdFromWfl() {
        return alwVdFromWfl;
    }

    public void setAlwVdFromWfl(String alwVdFromWfl) {
        this.alwVdFromWfl = alwVdFromWfl;
    }

    public String getAllowRskInSrRpt() {
        return allowRskInSrRpt;
    }

    public void setAllowRskInSrRpt(String allowRskInSrRpt) {
        this.allowRskInSrRpt = allowRskInSrRpt;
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

    public Long getRiskPriorityMedThres() {
        return riskPriorityMedThres;
    }

    public void setRiskPriorityMedThres(Long riskPriorityMedThres) {
        this.riskPriorityMedThres = riskPriorityMedThres;
    }

    public Long getRiskPriorityHighThres() {
        return riskPriorityHighThres;
    }

    public void setRiskPriorityHighThres(Long riskPriorityHighThres) {
        this.riskPriorityHighThres = riskPriorityHighThres;
    }

    public Long getRiskPriorityExtrThres() {
        return riskPriorityExtrThres;
    }

    public void setRiskPriorityExtrThres(Long riskPriorityExtrThres) {
        this.riskPriorityExtrThres = riskPriorityExtrThres;
    }

    public String getRiskPriorityLowColor() {
        return riskPriorityLowColor;
    }

    public void setRiskPriorityLowColor(String riskPriorityLowColor) {
        this.riskPriorityLowColor = riskPriorityLowColor;
    }

    public String getRiskPriorityMedColor() {
        return riskPriorityMedColor;
    }

    public void setRiskPriorityMedColor(String riskPriorityMedColor) {
        this.riskPriorityMedColor = riskPriorityMedColor;
    }

    public String getRiskPriorityHighColor() {
        return riskPriorityHighColor;
    }

    public void setRiskPriorityHighColor(String riskPriorityHighColor) {
        this.riskPriorityHighColor = riskPriorityHighColor;
    }

    public String getRiskPriorityExtrColor() {
        return riskPriorityExtrColor;
    }

    public void setRiskPriorityExtrColor(String riskPriorityExtrColor) {
        this.riskPriorityExtrColor = riskPriorityExtrColor;
    }

    public String getRiskPriorityLowCaReq() {
        return riskPriorityLowCaReq;
    }

    public void setRiskPriorityLowCaReq(String riskPriorityLowCaReq) {
        this.riskPriorityLowCaReq = riskPriorityLowCaReq;
    }

    public String getRiskPriorityMedCaReq() {
        return riskPriorityMedCaReq;
    }

    public void setRiskPriorityMedCaReq(String riskPriorityMedCaReq) {
        this.riskPriorityMedCaReq = riskPriorityMedCaReq;
    }

    public String getRiskPriorityHighCaReq() {
        return riskPriorityHighCaReq;
    }

    public void setRiskPriorityHighCaReq(String riskPriorityHighCaReq) {
        this.riskPriorityHighCaReq = riskPriorityHighCaReq;
    }

    public String getRiskPriorityExtrCaReq() {
        return riskPriorityExtrCaReq;
    }

    public void setRiskPriorityExtrCaReq(String riskPriorityExtrCaReq) {
        this.riskPriorityExtrCaReq = riskPriorityExtrCaReq;
    }

    public String getLimitTaskPlanComplete() {
        return limitTaskPlanComplete;
    }

    public void setLimitTaskPlanComplete(String limitTaskPlanComplete) {
        this.limitTaskPlanComplete = limitTaskPlanComplete;
    }

    public Long getSpecifiedRpn() {
        return specifiedRpn;
    }

    public void setSpecifiedRpn(Long specifiedRpn) {
        this.specifiedRpn = specifiedRpn;
    }

    public String getRiskEvaluationAcceptable() {
        return riskEvaluationAcceptable;
    }

    public void setRiskEvaluationAcceptable(String riskEvaluationAcceptable) {
        this.riskEvaluationAcceptable = riskEvaluationAcceptable;
    }

    public String getRiskEvaluationTolerable() {
        return riskEvaluationTolerable;
    }

    public void setRiskEvaluationTolerable(String riskEvaluationTolerable) {
        this.riskEvaluationTolerable = riskEvaluationTolerable;
    }

    public String getRiskEvaluationUndesirable() {
        return riskEvaluationUndesirable;
    }

    public void setRiskEvaluationUndesirable(String riskEvaluationUndesirable) {
        this.riskEvaluationUndesirable = riskEvaluationUndesirable;
    }

    public String getRiskEvaluationIntolerable() {
        return riskEvaluationIntolerable;
    }

    public void setRiskEvaluationIntolerable(String riskEvaluationIntolerable) {
        this.riskEvaluationIntolerable = riskEvaluationIntolerable;
    }

    public String getRiskEvaluationRare() {
        return riskEvaluationRare;
    }

    public void setRiskEvaluationRare(String riskEvaluationRare) {
        this.riskEvaluationRare = riskEvaluationRare;
    }

    public String getRiskEvaluationImprobable() {
        return riskEvaluationImprobable;
    }

    public void setRiskEvaluationImprobable(String riskEvaluationImprobable) {
        this.riskEvaluationImprobable = riskEvaluationImprobable;
    }

    public String getRiskEvaluationPossible() {
        return riskEvaluationPossible;
    }

    public void setRiskEvaluationPossible(String riskEvaluationPossible) {
        this.riskEvaluationPossible = riskEvaluationPossible;
    }

    public String getRiskEvaluationProbable() {
        return riskEvaluationProbable;
    }

    public void setRiskEvaluationProbable(String riskEvaluationProbable) {
        this.riskEvaluationProbable = riskEvaluationProbable;
    }

    public String getReqAllLinkedCaCls() {
        return reqAllLinkedCaCls;
    }

    public void setReqAllLinkedCaCls(String reqAllLinkedCaCls) {
        this.reqAllLinkedCaCls = reqAllLinkedCaCls;
    }

    public String getAlwTaskPlanCompleteWoCa() {
        return alwTaskPlanCompleteWoCa;
    }

    public void setAlwTaskPlanCompleteWoCa(String alwTaskPlanCompleteWoCa) {
        this.alwTaskPlanCompleteWoCa = alwTaskPlanCompleteWoCa;
    }

    public String getReqClsCaForTaskPlanComp() {
        return reqClsCaForTaskPlanComp;
    }

    public void setReqClsCaForTaskPlanComp(String reqClsCaForTaskPlanComp) {
        this.reqClsCaForTaskPlanComp = reqClsCaForTaskPlanComp;
    }

    public String getTransferTextForCa() {
        return transferTextForCa;
    }

    public void setTransferTextForCa(String transferTextForCa) {
        this.transferTextForCa = transferTextForCa;
    }

    public String getUseRskTypeToCaTypeRel() {
        return useRskTypeToCaTypeRel;
    }

    public void setUseRskTypeToCaTypeRel(String useRskTypeToCaTypeRel) {
        this.useRskTypeToCaTypeRel = useRskTypeToCaTypeRel;
    }

    public Long getRiskEvalAcceptable() {
        return riskEvalAcceptable;
    }

    public void setRiskEvalAcceptable(Long riskEvalAcceptable) {
        this.riskEvalAcceptable = riskEvalAcceptable;
    }

    public Long getRiskEvalTolerable() {
        return riskEvalTolerable;
    }

    public void setRiskEvalTolerable(Long riskEvalTolerable) {
        this.riskEvalTolerable = riskEvalTolerable;
    }

    public Long getRiskEvalUndesirable() {
        return riskEvalUndesirable;
    }

    public void setRiskEvalUndesirable(Long riskEvalUndesirable) {
        this.riskEvalUndesirable = riskEvalUndesirable;
    }

    public Long getRiskEvalIntolerable() {
        return riskEvalIntolerable;
    }

    public void setRiskEvalIntolerable(Long riskEvalIntolerable) {
        this.riskEvalIntolerable = riskEvalIntolerable;
    }

    public Long getRiskEvalRare() {
        return riskEvalRare;
    }

    public void setRiskEvalRare(Long riskEvalRare) {
        this.riskEvalRare = riskEvalRare;
    }

    public Long getRiskEvalImprobable() {
        return riskEvalImprobable;
    }

    public void setRiskEvalImprobable(Long riskEvalImprobable) {
        this.riskEvalImprobable = riskEvalImprobable;
    }

    public Long getRiskEvalPossible() {
        return riskEvalPossible;
    }

    public void setRiskEvalPossible(Long riskEvalPossible) {
        this.riskEvalPossible = riskEvalPossible;
    }

    public Long getRiskEvalProbable() {
        return riskEvalProbable;
    }

    public void setRiskEvalProbable(Long riskEvalProbable) {
        this.riskEvalProbable = riskEvalProbable;
    }

    public Long getRiskPrioritySpecRatio() {
        return riskPrioritySpecRatio;
    }

    public void setRiskPrioritySpecRatio(Long riskPrioritySpecRatio) {
        this.riskPrioritySpecRatio = riskPrioritySpecRatio;
    }
}
