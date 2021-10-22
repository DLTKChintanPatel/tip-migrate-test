// LINT_TAG 9C16FA8E8C88184D9434F153482E12CFB2D9F8DA32603DAC430412B3419F8460
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CaTypeDomain {
    constructor () {
        this.clear();
        this.localizationService = {};
        this.saveDataWarningModalActive = false;
    }

    clear () {
        AP.set(this, {});
        this.recordEdited = false;
        this.newRecord = false;
        this.relationDataEdited = false;
        this.saveDataDisable = true;
        this.isScreenReadOnly = false;
        this.savedIsScreenReadOnly = false;
        this.currentRecordIndex = 0;
        this.allAttachmentBarSettings = [];
        this.currentSelectedRecord = {
            "caTypeExt": {
                "notiTempltWarnUser":      'Default CA Escalation Template',
                "notiTempltEscalation":    'Default CA Escalation Template',
                "notiTempltAssigned":      'Default CA Escalation Template',
                "notiTempltApproved":      'Default CA Escalation Template',
                "notiTempltTaskCompleted": 'Default CA Escalation Template',
                "notiTempltReassigned":    'Default CA Notification Template',
                "useEmailForCa":           'T',
                'reqTaskActionDueDate':    'F',
                'statusForTaskEmail':      'P',
                'sendTaskEmailAssigned':   'T',
                'sendTaskEmailApproved':   'F',
                'sendTaskEmailPrior':      'F',
                'ownerValidate':           'O',
                "editOwnerWoReverseValue": false,
                "discrepancyDesc":         null,
                "discrepancyDescTable":    null,
                "followUpDesc":            null,
                "followUpDescTable":       null
            }
        };
        this.caTypeGridOriginalData = [];
        this.caTypeGridData = [];
        this.caTypeGridResults = [];
        this.caTypeFilterValue = "";
        this.savedCurrentRecordIndex = 0;
        this.savedCurrentSelectedRecord = {};
        this.savedCaTypeGridOriginalData = [];
        this.savedCaTypeGridData = [];
        this.savedCaTypeGridResults = [];
        this.savedCaTypeFilterValue = "";
        this.showHistory = false;
        this.mapSource = {};
    }

    updateCaTypeGridData() {
        if (this.currentSelectedRecordOriginalData.typeRev > 1) {
            if (this.caTypeGridOriginalData && this.caTypeGridOriginalData.length > 0) {
                let rowIndex = this.caTypeGridOriginalData.findIndex(item => item.type == this.currentSelectedRecordOriginalData.type);
                if (rowIndex != -1) {
                    this.caTypeGridOriginalData[rowIndex] = this.currentSelectedRecordOriginalData;
                }
            }
            if (this.caTypeGridData && this.caTypeGridData.length > 0) {
                let rowIndex = this.caTypeGridData.findIndex(item => item.type == this.currentSelectedRecordOriginalData.type);
                if (rowIndex != -1) {
                    this.caTypeGridData[rowIndex] = this.currentSelectedRecordOriginalData;
                    this.createMapSource();
                }
            }
            if (this.caTypeGridResults && this.caTypeGridResults.length > 0) {
                let rowIndex = this.caTypeGridResults.findIndex(item => item.type == this.currentSelectedRecordOriginalData.type);
                if (rowIndex != -1) {
                    this.caTypeGridResults[rowIndex] = this.currentSelectedRecordOriginalData;
                }
            }
        } else {
            this.caTypeGridOriginalData.push(this.currentSelectedRecordOriginalData);
            this.caTypeGridData.push(this.currentSelectedRecordOriginalData);
            this.caTypeGridResults.push(this.currentSelectedRecordOriginalData);
            this.createMapSource();
        }
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.caTypeGridData.slice(),
            "paginate": false
        });
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    //Convert date object into detailed date string (mm/dd/yyy hh:mm:ss)
    dateToFrmtDateDetailed(dateObj) {
        if (dateObj) {
            let date = new Date(dateObj);
            let str = "" + (date.getMonth() + 1);
            let pad = "00";
            let month = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getDate();
            let day = pad.substring(0, pad.length - str.length) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring(0, pad.length - str.length) + str;
            pad = "00";
            str = "" + date.getHours();
            let hours = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getMinutes();
            let minutes = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getSeconds();
            let seconds = pad.substring(0, pad.length - str.length) + str;
            let amOrPm = date.getHours() >= 12 ? ' pm' : ' am';

            let frmtDate = (month + '/' + day + '/' + year + " " + hours + ":" + minutes + ":" + seconds + amOrPm);
            return frmtDate;
        } else {
            return null;
        }
    }

    convertDataForUi(item) {
        item.revDateText = this.dateToFrmtDateDetailed(item.revDate);
        item.autoAssignAuthorWaValue = item.autoAssignAuthorWa == 'T' ? true : false;
        item.autoAssignAuthorWflValue = item.autoAssignAuthorWfl == 'T' ? true : false;
        item.autoAssignAuthorWclValue = item.autoAssignAuthorWcl == 'T' ? true : false;
        item.activateFirstPassValue = item.activateFirstPass == 'T' ? true : false;
        item.activateHumanFactorValue = item.activateHumanFactor == 'T' ? true : false;
        item.emergencyResponseValue = item.emergencyResponse == 'T' ? true : false;
        item.containmentValue = item.containment == 'T' ? true : false;
        item.useRiskAssessmentValue = item.useRiskAssessment == 'T' ? true : false;
        item.effectivenessValue = item.effectiveness == 'T' ? true : false;
        item.mustEnterContainmentTextValue = item.mustEnterContainmentText == 'T' ? true : false;
        item.mustEnterEffectivenessTextValue = item.mustEnterEffectivenessText == 'T' ? true : false;
        item.calcRespWWrkdayValue = item.calcRespWWrkday == 'T' ? true : false;
        item.calcWflDueWithDefFlwDaysValue = item.calcWflDueWithDefFlwDays == 'T' ? true : false;
        item.enableTaskPlanValue = item.disableTaskPlan == 'T' ? false : true;
        item.activateTaskPlanningDisValue = item.activateTaskPlanningDis == 'T' ? true : false;
        item.mustCompleteAssignToValue = item.mustCompleteAssignTo == 'T' ? true : false;
        item.restrictTaskCompletionValue = item.restrictTaskCompletion == 'T' ? true : false;
        item.consolidateTaskPlanValue = item.consolidateTaskPlan == 'T' ? true : false;
        item.allowTypeEditTaskPlanReqValue = item.allowTypeEditTaskPlanReq == 'T' ? true : false;
        item.editTaskPlanDateCompleteValue = item.editTaskPlanDateComplete == 'T' ? true : false;
        item.activateParallelEmailsValue = item.activateParallelEmails == 'T' ? true : false;
        item.allowCaInSrRptValue = item.allowCaInSrRpt == 'T' ? true : false;
        item.appliesToSrValue = item.appliesToSr == 'T' ? true : false;
        item.useDateResponseReceivedValue = item.useDateResponseReceived == 'T' ? true : false;
        item.appliesToPsValue = item.appliesToPs == 'T' ? true : false;
        item.allowPortalViewWoCauseValue = item.allowPortalViewWoCause == 'T' ? true : false;
        item.caShowCcDescValue = item.caShowCcDesc == 'T' ? true : false;
        item.caShowCaDescValue = item.caShowCaDesc == 'T' ? true : false;
        item.useCaToCcValue = item.useCaToCc == 'T' ? true : false;
        item.useCaToCaValue = item.useCaToCa == 'T' ? true : false;
        item.useCaToStdTextValue = item.useCaToStdText == 'T' ? true : false;
        item.useCaToCategoryValue = item.useCaToCategory == 'T' ? true : false;
        item.useCaToProcessValue = item.useCaToProcess == 'T' ? true : false;
        item.useCaTypeToFactoryValue = item.useCaTypeToFactory == 'T' ? true : false;
        item.useCaToDefectLocationValue = item.useCaToDefectLocation == 'T' ? true : false;
        item.useProjectToProgramValue = item.useProjectToProgram == 'T' ? true : false;
        item.enableApprovalRelationValue = item.enableApprovalRelation == 'T' ? true : false;
        item.fillCatNewValue = item.fillCatNew == 'T' ? true : false;
        item.fillPcNewValue = item.fillPcNew == 'T' ? true : false;
        item.fillCcWcaValue = item.fillCcWca == 'T' ? true : false;
        item.fillCaWcaValue = item.fillCaWca == 'T' ? true : false;

        item.alwVdFromNewValue = item.alwVdFromNew == 'T' ? true : false;
        item.alwVdFromWcaValue = item.alwVdFromWca == 'T' ? true : false;
        item.alwVdFromWaValue = item.alwVdFromWa == 'T' ? true : false;
        item.alwVdFromWflValue = item.alwVdFromWfl == 'T' ? true : false;
        item.alwVdFromWclValue = item.alwVdFromWcl == 'T' ? true : false;
        item.alwVdFromClsValue = item.alwVdFromCls == 'T' ? true : false;
        item.restrictClsValue =  item.restrictCls == 'T' ? true : false;
        item.alwRvrsFromClsValue =  item.alwRvrsFromCls == 'T' ? true : false;
        item.rvrsCmntPrmptValue =  item.rvrsCmntPrmpt == 'T' ? true : false;
        item.forceReverseCommentValue =  item.forceReverseComment == 'T' ? true : false;
        item.reasCmntPrmptValue =  item.reasCmntPrmpt == 'T' ? true : false;
        item.forceReassignCommentValue =  item.forceReassignComment == 'T' ? true : false;
        item.resetEscIfReassignValue =  item.resetEscIfReassign == 'T' ? true : false;
        item.limitReassignToAuthorValue =  item.limitReassignToAuthor == 'T' ? true : false;
        item.editSupplierWoReverseValue =  item.editSupplierWoReverse == 'T' ? true : false;
        item.editSummaryWoReverseValue =  item.editSummaryWoReverse == 'T' ? true : false;
        item.editPartWoReverseValue =  item.editPartWoReverse == 'T' ? true : false;
        item.editAssocDocsWoReverseValue =  item.editAssocDocsWoReverse == 'T' ? true : false;
        item.editWorkOrderWoReverseValue =  item.editWorkOrderWoReverse == 'T' ? true : false;
        item.editFactoryWoReverseValue =  item.editFactoryWoReverse == 'T' ? true : false;
        item.editWorkCenterWoReverseValue =  item.editWorkCenterWoReverse == 'T' ? true : false;
        item.editFracasWoReverseValue =  item.editFracasWoReverse == 'T' ? true : false;
        item.editDateRespRecWoReverseValue =  item.editDateRespRecWoReverse == 'T' ? true : false;
        item.editDateRespDueWoReverseValue =  item.editDateRespDueWoReverse == 'T' ? true : false;
        item.editDateExtendedWoReverseValue =  item.editDateExtendedWoReverse == 'T' ? true : false;
        item.editLocationCodeWoReverseValue =  item.editLocationCodeWoReverse == 'T' ? true : false;
        item.editCaPriorityWoReverseValue =  item.editCaPriorityWoReverse == 'T' ? true : false;
        item.editAssocPartsWoReverseValue =  item.editAssocPartsWoReverse == 'T' ? true : false;
        item.editCustDueDateWoReverseValue =  item.editCustDueDateWoReverse == 'T' ? true : false;
        item.editDateSubCustWoReverseValue =  item.editDateSubCustWoReverse == 'T' ? true : false;
        item.editProjContWoReverseValue =  item.editProjContWoReverse == 'T' ? true : false;
        item.editCatOnDiscrepTabValue =  item.editCatOnDiscrepTab == 'T' ? true : false;
        item.editProcessOnDiscrepTabValue =  item.editProcessOnDiscrepTab == 'T' ? true : false;
        item.editDefLocOnDiscrepTabValue =  item.editDefLocOnDiscrepTab == 'T' ? true : false;
        item.editDiscDescOnDiscrepTabValue =  item.editDiscDescOnDiscrepTab == 'T' ? true : false;
        item.editPopupWoReverseDiscValue =  item.editPopupWoReverseDisc == 'T' ? true : false;
        item.editCauseOnCauseTabValue =  item.editCauseOnCauseTab == 'T' ? true : false;
        item.editCauseDescOnCauseTabValue =  item.editCauseDescOnCauseTab == 'T' ? true : false;
        item.editCaOnCauseTabValue =  item.editCaOnCauseTab == 'T' ? true : false;
        item.editCaDescOnCauseTabValue =  item.editCaDescOnCauseTab == 'T' ? true : false;
        item.editPopupWoReverseWcaValue =  item.editPopupWoReverseWca == 'T' ? true : false;
        item.editPrevDescOnCauseTabValue =  item.editPrevDescOnCauseTab == 'T' ? true : false;
        item.editFlwCommOnFlwTabValue =  item.editFlwCommOnFlwTab == 'T' ? true : false;
        item.editDateActDueOnFlwTabValue =  item.editDateActDueOnFlwTab == 'T' ? true : false;
        item.editDateEffOnFlwTabValue =  item.editDateEffOnFlwTab == 'T' ? true : false;
        item.editQtyEffOnFlwTabValue =  item.editQtyEffOnFlwTab == 'T' ? true : false;
        item.editUnitEffOnFlwTabValue =  item.editUnitEffOnFlwTab == 'T' ? true : false;
        item.editPopupWoReverseFlwValue =  item.editPopupWoReverseFlw == 'T' ? true : false;
        item.caTypeExt.editOwnerWoReverseValue =  item.caTypeExt.editOwnerWoReverse == 'T' ? true : false;

        // item.forceCaSummary = item.forceCaSummary == 'T' ? true : false;
        // item.forceCaDateIdentified = item.forceCaDateIdentified == 'T' ? true : false;
        // item.forceDateActionDue = item.forceDateActionDue == 'T' ? true : false;
        // item.forceLotQty = item.forceLotQty == 'T' ? true : false;
        // item.forceInspectQty = item.forceInspectQty == 'T' ? true : false;
        // item.forceNcQty = item.forceNcQty == 'T' ? true : false;
        // item.forceCostOfQuality = item.forceCostOfQuality == 'T' ? true : false;
        item.promptDateExtendedComment = item.promptDateExtendedComment == 'T' ? true : false;
        item.requireDateExtendedComment = item.requireDateExtendedComment == 'T' ? true : false;

        //Ext dynamic field needs to be manually assigned
        item.ownerValidate = item.caTypeExt.ownerValidate;
    }

    convertDataForServer(item) {
        item.autoAssignAuthorWa = item.autoAssignAuthorWaValue == true ? 'T' : 'F';
        item.autoAssignAuthorWfl = item.autoAssignAuthorWflValue == true ? 'T' : 'F';
        item.autoAssignAuthorWcl = item.autoAssignAuthorWclValue == true ? 'T' : 'F';
        item.activateFirstPass = item.activateFirstPassValue == true ? 'T' : 'F';
        item.activateHumanFactor = item.activateHumanFactorValue == true ? 'T' : 'F';
        item.emergencyResponse = item.emergencyResponseValue == true ? 'T' : 'F';
        item.containment = item.containmentValue == true ? 'T' : 'F';
        item.useRiskAssessment = item.useRiskAssessmentValue == true ? 'T' : 'F';
        item.effectiveness = item.effectivenessValue == true ? 'T' : 'F';
        item.mustEnterContainmentText = item.mustEnterContainmentTextValue == true ? 'T' : 'F';
        item.mustEnterEffectivenessText = item.mustEnterEffectivenessTextValue == true ? 'T' : 'F';
        item.calcRespWWrkday = item.calcRespWWrkdayValue == true ? 'T' : 'F';
        item.calcWflDueWithDefFlwDays = item.calcWflDueWithDefFlwDaysValue == true ? 'T' : 'F';
        item.disableTaskPlan = item.enableTaskPlanValue == true ? 'F' : 'T';
        item.activateTaskPlanningDis = item.activateTaskPlanningDisValue == true ? 'T' : 'F';
        item.mustCompleteAssignTo = item.mustCompleteAssignToValue == true ? 'T' : 'F';
        item.restrictTaskCompletion = item.restrictTaskCompletionValue == true ? 'T' : 'F';
        item.consolidateTaskPlan = item.consolidateTaskPlanValue == true ? 'T' : 'F';
        item.allowTypeEditTaskPlanReq = item.allowTypeEditTaskPlanReqValue == true ? 'T' : 'F';
        item.editTaskPlanDateComplete = item.editTaskPlanDateCompleteValue == true ? 'T' : 'F';
        item.activateParallelEmails = item.activateParallelEmailsValue == true ? 'T' : 'F';
        item.allowCaInSrRpt = item.allowCaInSrRptValue == true ? 'T' : 'F';
        item.appliesToSr = item.appliesToSrValue == true ? 'T' : 'F';
        item.useDateResponseReceived = item.useDateResponseReceivedValue == true ? 'T' : 'F';
        item.appliesToPs = item.appliesToPsValue == true ? 'T' : 'F';
        item.allowPortalViewWoCause = item.allowPortalViewWoCauseValue == true ? 'T' : 'F';
        item.caShowCcDesc = item.caShowCcDescValue == true ? 'T' : 'F';
        item.caShowCaDesc = item.caShowCaDescValue == true ? 'T' : 'F';
        item.useCaToCc = item.useCaToCcValue == true ? 'T' : 'F';
        item.useCaToCa = item.useCaToCaValue == true ? 'T' : 'F';
        item.useCaToStdText = item.useCaToStdTextValue == true ? 'T' : 'F';
        item.useCaToCategory = item.useCaToCategoryValue == true ? 'T' : 'F';
        item.useCaToProcess = item.useCaToProcessValue == true ? 'T' : 'F';
        item.useCaTypeToFactory = item.useCaTypeToFactoryValue == true ? 'T' : 'F';
        item.useCaToDefectLocation = item.useCaToDefectLocationValue == true ? 'T' : 'F';
        item.useProjectToProgram = item.useProjectToProgramValue == true ? 'T' : 'F';
        item.enableApprovalRelation = item.enableApprovalRelationValue == true ? 'T' : 'F';
        item.fillCatNew = item.fillCatNewValue == true ? 'T' : 'F';
        item.fillPcNew = item.fillPcNewValue == true ? 'T' : 'F';
        item.fillCcWca = item.fillCcWcaValue == true ? 'T' : 'F';
        item.fillCaWca = item.fillCaWcaValue == true ? 'T' : 'F';

        item.alwVdFromNew = item.alwVdFromNewValue == true ? 'T' : 'F';
        item.alwVdFromWca = item.alwVdFromWcaValue == true ? 'T' : 'F';
        item.alwVdFromWa = item.alwVdFromWaValue == true ? 'T' : 'F';
        item.alwVdFromWfl = item.alwVdFromWflValue == true ? 'T' : 'F';
        item.alwVdFromWcl = item.alwVdFromWclValue == true ? 'T' : 'F';
        item.alwVdFromCls = item.alwVdFromClsValue == true ? 'T' : 'F';
        item.restrictCls =  item.restrictClsValue == true ? 'T' : 'F';
        item.alwRvrsFromCls =  item.alwRvrsFromClsValue == true ? 'T' : 'F';
        item.rvrsCmntPrmpt =  item.rvrsCmntPrmptValue == true ? 'T' : 'F';
        item.forceReverseComment =  item.forceReverseCommentValue == true ? 'T' : 'F';
        item.reasCmntPrmpt =  item.reasCmntPrmptValue == true ? 'T' : 'F';
        item.forceReassignComment =  item.forceReassignCommentValue == true ? 'T' : 'F';
        item.resetEscIfReassign =  item.resetEscIfReassignValue == true ? 'T' : 'F';
        item.limitReassignToAuthor =  item.limitReassignToAuthorValue == true ? 'T' : 'F';
        item.editSupplierWoReverse =  item.editSupplierWoReverseValue == true ? 'T' : 'F';
        item.editSummaryWoReverse =  item.editSummaryWoReverseValue == true ? 'T' : 'F';
        item.editPartWoReverse =  item.editPartWoReverseValue == true ? 'T' : 'F';
        item.editAssocDocsWoReverse =  item.editAssocDocsWoReverseValue == true ? 'T' : 'F';
        item.editWorkOrderWoReverse =  item.editWorkOrderWoReverseValue == true ? 'T' : 'F';
        item.editFactoryWoReverse =  item.editFactoryWoReverseValue == true ? 'T' : 'F';
        item.editWorkCenterWoReverse =  item.editWorkCenterWoReverseValue == true ? 'T' : 'F';
        item.editFracasWoReverse =  item.editFracasWoReverseValue == true ? 'T' : 'F';
        item.editDateRespRecWoReverse =  item.editDateRespRecWoReverseValue == true ? 'T' : 'F';
        item.editDateRespDueWoReverse =  item.editDateRespDueWoReverseValue == true ? 'T' : 'F';
        item.editDateExtendedWoReverse =  item.editDateExtendedWoReverseValue == true ? 'T' : 'F';
        item.editLocationCodeWoReverse =  item.editLocationCodeWoReverseValue == true ? 'T' : 'F';
        item.editCaPriorityWoReverse =  item.editCaPriorityWoReverseValue == true ? 'T' : 'F';
        item.editAssocPartsWoReverse =  item.editAssocPartsWoReverseValue == true ? 'T' : 'F';
        item.editCustDueDateWoReverse =  item.editCustDueDateWoReverseValue == true ? 'T' : 'F';
        item.editDateSubCustWoReverse =  item.editDateSubCustWoReverseValue == true ? 'T' : 'F';
        item.editProjContWoReverse =  item.editProjContWoReverseValue == true ? 'T' : 'F';
        item.editCatOnDiscrepTab =  item.editCatOnDiscrepTabValue == true ? 'T' : 'F';
        item.editProcessOnDiscrepTab =  item.editProcessOnDiscrepTabValue == true ? 'T' : 'F';
        item.editDefLocOnDiscrepTab =  item.editDefLocOnDiscrepTabValue == true ? 'T' : 'F';
        item.editDiscDescOnDiscrepTab =  item.editDiscDescOnDiscrepTabValue == true ? 'T' : 'F';
        item.editPopupWoReverseDisc =  item.editPopupWoReverseDiscValue == true ? 'T' : 'F';
        item.editCauseOnCauseTab =  item.editCauseOnCauseTabValue == true ? 'T' : 'F';
        item.editCauseDescOnCauseTab =  item.editCauseDescOnCauseTabValue == true ? 'T' : 'F';
        item.editCaOnCauseTab =  item.editCaOnCauseTabValue == true ? 'T' : 'F';
        item.editCaDescOnCauseTab =  item.editCaDescOnCauseTabValue == true ? 'T' : 'F';
        item.editPopupWoReverseWca =  item.editPopupWoReverseWcaValue == true ? 'T' : 'F';
        item.editPrevDescOnCauseTab =  item.editPrevDescOnCauseTabValue == true ? 'T' : 'F';
        item.editFlwCommOnFlwTab =  item.editFlwCommOnFlwTabValue == true ? 'T' : 'F';
        item.editDateActDueOnFlwTab =  item.editDateActDueOnFlwTabValue == true ? 'T' : 'F';
        item.editDateEffOnFlwTab =  item.editDateEffOnFlwTabValue == true ? 'T' : 'F';
        item.editQtyEffOnFlwTab =  item.editQtyEffOnFlwTabValue == true ? 'T' : 'F';
        item.editUnitEffOnFlwTab =  item.editUnitEffOnFlwTabValue == true ? 'T' : 'F';
        item.editPopupWoReverseFlw =  item.editPopupWoReverseFlwValue == true ? 'T' : 'F';
        item.caTypeExt.editOwnerWoReverse =  item.caTypeExt.editOwnerWoReverseValue == true ? 'T' : 'F';

        // item.forceCaDateIdentified = item.forceCaDateIdentified == true ? 'T' : 'F';
        // item.forceDateActionDue = item.forceDateActionDue == true ? 'T' : 'F';
        // item.forceLotQty = item.forceLotQty == true ? 'T' : 'F';
        // item.forceInspectQty = item.forceInspectQty == true ? 'T' : 'F';
        // item.forceNcQty = item.forceNcQty == true ? 'T' : 'F';
        // item.forceCostOfQuality = item.forceCostOfQuality == true ? 'T' : 'F';
        item.promptDateExtendedComment = item.promptDateExtendedComment == true ? 'T' : 'F';
        item.requireDateExtendedComment = (item.promptDateExtendedComment == 'T' && item.requireDateExtendedComment == true) ? 'T' : 'F';

        //Ext dynamic field needs to be manually assigned
        item.caTypeExt.ownerValidate = item.ownerValidate;
    }

    dumpToLog () {
        $log.info( 'caTypeDomain ', AP.get( this ) );
    }

    static factory () {
        return new CaTypeDomain();
    }
}

export default CaTypeDomain;