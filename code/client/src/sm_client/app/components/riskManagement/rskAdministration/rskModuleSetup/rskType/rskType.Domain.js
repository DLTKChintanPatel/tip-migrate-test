// LINT_TAG 4285522EBFC5C9BE89104181DD15DFA694C8EAD7F3D03F76D4D626C502C13483
'use strict';

const AP = new WeakMap();

class RskTypeDomain {
    constructor () {
        this.clear();
        this.dataToConvert = [
            "alwVdFromNew",
            "alwVdFromWp",
            "alwVdFromWa",
            "alwVdFromWcl",
            "alwVdFromCls",
            "alwVdFromWfl",
            "autoAssignAuthorWa",
            "autoAssignAuthorWcl",
            "restrictTaskCompletion",
            "editTaskPlanDateComplete",
            "activateParallelEmails",
            "restrictCls",
            "alwRvrsFromCls",
            "rvrsCmntPrmpt",
            "forceReverseComment",
            "reasCmntPrmpt",
            "forceReassignComment",
            "resetEscIfReassign",
            "limitReassignToAuthor",
            "sendTaskEmailApproved",
            "forceRskSummary",
            "lockSupplierFld",
            "lockPnFld",
            "lockContractFld",
            "lockProjectFld",
            "lockPoFld",
            "lockPlannerFld",
            "lockProgramFld",
            "lockCustomerNumber",
            "lockPoLineFld",
            "lockSiteCode",
            "lockBuyerFld",
            "useRskToStdText",
            "allowRskInSrRpt",
            "calcRespWWrkday",
            "appliesToSr",
            "lockPriorityFld",
            "useRskToCc",
            "useRskToCa",
            "editOwnerWoReverse",
            "frcDsplyRskPop",
            "frcCmpltRskPop",
            "rskShowRskDesc",
            "rskShowCcDesc",
            "frcDsplyDisPop",
            "frcCmpltDisPop",
            "frcDsplyFlwPop",
            "frcDsplyIdnPop",
            "frcCmpltIdnPop",
            "printRskPopup",
            "printDisPopup",
            "printFlwPopup",
            "printIdnPopup",
            "alwIdentEdit",
            "lockRskLotQty",
            "lockRskQtyInsp",
            "lockRskQtyNc",
            "useRskToCategory",
            "autoAssignAuthorWfl",
            "factryCdValidate",
            "locationValidate",
            "fillCcWca",
            "fillRskWca",
            "activateTaskPlanningDis",
            "mustCompleteAssignTo",
            "fillCatNew",
            "mustEnterRskDesc",
            "wcaAssignmntCc",
            "rskTypeClass",
            "appliesToPs",
            "fillPcNew",
            "forceProcessDis",
            "mustEnterPaDesc",
            "wcValidate",
            "lockWorkCntrFld",
            "lockCategoryFld",
            "lockProcessFld",
            "validateFracasIdentifier",
            "useDateResponseReceived",
            "mustEnterDiscrepancyDesc",
            "typeStyle",
            "emergencyResponse",
            "containment",
            "effectiveness",
            "allowPopupPrinting",
            "mustEnterCauseDesc",
            "mustEnterContainmentText",
            "allowPortalViewWoCause",
            "frcCmpltFlwPop",
            "calcRespWWrkday",
            "priorityRatingValidate",
            "forceRskDateIdentified",
            "requireRsknumber",
            "useRskToProcess",
            "useRskTypeToFactory",
            "activateFirstPass",
            "lockWorkSupervisorFld",
            "workSupervisorValidate",
            "ignorePredecessor",
            "lockDateCreated",
            "reqFollowupComment",
            "reqFollowupCommentTask",
            "promptDateExtendedComment",
            "requireDateExtendedComment",
            "useRskToDefectLocation",
            "forceLotQty",
            "forceInspectQty",
            "forceNcQty",
            "categoryValidate",
            "processValidate",
            "forceCostOfQuality",
            "mslLevelValidate",
            "plannerValidate",
            "productGroupValidate",
            "productSubGroupValidate",
            "manPartNumValidate",
            "siteCodeValidate",
            "buyerValidate",
            "supplierPartValidate",
            "woValidate",
            "drawingNumValidate",
            "drawingRevValidate",
            "enditemSnValidate",
            "custRskNumberValidate",
            "lotNumValidate",
            "partCriticalityValidate",
            "costValidate",
            "quantityValidate",
            "salesOrdNumValidate",
            "salesOrdLineNumValidate",
            "forceDateActionDue",
            "defLocValidate",
            "lockDefLocFld",
            "activateHumanFactor",
            "validateHumanFactorCategory",
            "lockHumanFactorCategory",
            "editSupplierWoReverse",
            "lockLocationFld",
            "editSummaryWoReverse",
            "editPartWoReverse",
            "editAssocDocsWoReverse",
            "editWorkOrderWoReverse",
            "editFactoryWoReverse",
            "editWorkCenterWoReverse",
            "editFracasWoReverse",
            "editDateRespRecWoReverse",
            "editDateRespDueWoReverse",
            "editDateExtendedWoReverse",
            "editRskPriorityWoReverse",
            "editAssocPartsWoReverse",
            "editCustDueDateWoReverse",
            "editDateSubCustWoReverse",
            "editProjContWoReverse",
            "editPopupWoReverseId",
            "editCatOnDiscrepTab",
            "editProcessOnDiscrepTab",
            "editDefLocOnDiscrepTab",
            "editDiscDescOnDiscrepTab",
            "editPopupWoReverseDisc",
            "editCauseOnCauseTab",
            "editCauseDescOnCauseTab",
            "editRskOnCauseTab",
            "editRskDescOnCauseTab",
            "editPopupWoReverseWca",
            "editFlwCommOnFlwTab",
            "editDateActDueOnFlwTab",
            "editDateEffOnFlwTab",
            "editQtyEffOnFlwTab",
            "editUnitEffOnFlwTab",
            "editPopupWoReverseFlw",
            "custDueDateValidate",
            "dateSubmitToCustValidate",
            "consolidateTaskPlan",
            "disableTaskPlan",
            "allowTypeEditTaskPlanReq",
            "useProjectToProgram",
            "useRiskAssessment",
            "editLocationCodeWoReverse",
            "enableApprovalRelation",
            "mustEnterEffectivenessText",
            "calcWflDueWithDefFlwDays",
            "subtierSupplierValidate",
            "statusForTaskEmail",
            "editPrevDescOnCauseTab",
            "transferTextForCa",
            "useRskTypeToCaTypeRel",
            "reqAllLinkedCaCls",
            "usingCaTrace"
        ];
        this.localizationService = {};
        this.saveDataWarningModalActive = false;
        this.isFieldReadOnly = false;
    }

    clear() {
        AP.set(this, {});
        this.recordEdited = false;
        this.newRecord = false;
        this.relationDataEdited = false;
        this.saveDataDisable = true;
        this.isScreenReadOnly = false;
        this.savedIsScreenReadOnly = false;
        this.isCommentsUpdated = false;
        this.comments = "";
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.rskTypeGridOriginalData = [];
        this.rskTypeGridData = [];
        this.rskTypeGridResults = [];
        this.savedCurrentRecordIndex = 0;
        this.savedCurrentSelectedRecord = {};
        this.savedRskTypeGridOriginalData = [];
        this.savedRskTypeGridData = [];
        this.savedRskTypeGridResults = [];
        this.showHistory = false;
        this.mapSource = {};
        this.timeOfDayWarn = false;
        this.rskTypeGridData = [];
        this.gridSettings = {};
        this.gridDataResults = [];
        this.savedgridDataResults = [];
        this.queryBusinessUnit = "";
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.isCommentsUpdated = false;
        this.comments = "";
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.rskTypeGridData.slice(),
            "paginate": false
        });
        this.gridDataResults = this.mapSource.store()._array.slice();
    }

    dumpToLog () {
        $log.info( 'rskTypeDomain ', AP.get( this ) );
    }

    static factory() {
        return new RskTypeDomain();
    }
}

export default RskTypeDomain;