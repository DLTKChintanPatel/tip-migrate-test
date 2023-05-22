// LINT_TAG B5E0E943829B9DBF3403CC4ED7BD433448F86F3D2B69C7F79277A073A79D22CC
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { UIRouter } from '@uirouter/angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { dateToFrmtDateDetailed, frmtDateToDate } from '../../../../../utils/dateUtils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { StateInfoService } from 'src/sm_client/app/common/stateInfoService/stateInfoService.service';
import { CaTypeService } from './caType.service';
import { CaTypeDomain } from './caType.domain';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';

class CaTypeCommonController extends BaseComponentController {
    caTypeService: CaTypeService;
    domain: CaTypeDomain;
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    templateList: any[];
    stateInfoService: StateInfoService;
    hasSavedAttachmentBars: boolean;

    constructor(name: string, caTypeService: CaTypeService, caTypeDomain: CaTypeDomain, 
        uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super(name, tipSharedService.angularDataService, uiRouter, caTypeDomain, tipSharedService);
        this.caTypeService = caTypeService;
        this.domain = caTypeDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.stateInfoService = tipSharedService.stateInfoService;
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.setScreenStatus();
        this.domain.currentSelectedRecordOriginalData = lodash.cloneDeep(this.domain.currentSelectedRecord);
        this.domain.dispatchEvent('CA_TYPE_RECORD_CHANGED');
        this.domain.dispatchEvent('CA_TYPE_RECORD_CHANGED_CHILD');
    }

    setScreenStatus() {
        if (this.userData.menuAccessMap.CAfrmCaType416 && this.userData.menuAccessMap.CAfrmCaType416.accessType == 'E' && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit) {
            if (!this.domain.showHistory) {
                this.domain.isScreenReadOnly = false;
            } else {
                this.domain.isScreenReadOnly = true;
            }
            this.domain.savedIsScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
            this.domain.savedIsScreenReadOnly = true;
        }
    }

    dataModified() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    doFocus(focusId) {
        if (focusId) {
            document.getElementById(focusId).focus();
        }
    }

    convertDataForUi(item) {
        item.revDate = dateToFrmtDateDetailed(item.revDate);
        item.autoAssignAuthorWaValue = item.autoAssignAuthorWa == 'T' ? true : false;
        item.autoAssignAuthorWflValue = item.autoAssignAuthorWfl == 'T' ? true : false;
        item.autoAssignAuthorWclValue = item.autoAssignAuthorWcl == 'T' ? true : false;
        item.activateFirstPassValue = item.activateFirstPass == 'T' ? true : false;
        item.activateHumanFactorValue = item.activateHumanFactor == 'T' ? true : false;
        item.emergencyResponseValue = item.emergencyResponse == 'T' ? 'T' : 'F';
        item.containmentValue = item.containment == 'T' ? 'T' : 'F';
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
        item.frcCmpltDisPopValue = item.frcCmpltDisPop == 'T' ? true : false;
        item.frcCmpltCaPopValue = item.frcCmpltCaPop == 'T' ? true : false;
        item.frcCmpltFlwPopValue = item.frcCmpltFlwPop == 'T' ? true : false;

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
        item.emergencyResponse = item.emergencyResponseValue == 'T' ? 'T' : 'F';
        item.containment = item.containmentValue == 'T' ? 'T' : 'F';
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
        item.frcCmpltDisPop = item.frcCmpltDisPopValue == true ? 'T' : 'F';
        item.frcCmpltCaPop = item.frcCmpltCaPopValue == true ? 'T' : 'F';
        item.frcCmpltFlwPop = item.frcCmpltFlwPopValue == true ? 'T' : 'F';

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

    validateNotificationTemplate(field) {
        if (!(this.domain.currentSelectedRecord.caTypeExt && this.domain.currentSelectedRecord.caTypeExt[field])) {
            return;
        }
        if (this.templateList && this.templateList.length > 0) {
            this.checkTemplateExist(field);
        } else {
            let params = {
                "moduleType":   'CA',
                "businessUnit": this.userData.businessUnit
            };
            this.angularDataService.getNotificationTemplates(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.templateList = data.notificationTemplateList ? data.notificationTemplateList : [];
                    this.checkTemplateExist(field);
                }
            });
        }
    }

    checkTemplateExist(field) {
        for (let item of this.templateList) {
            if (this.domain.currentSelectedRecord.caTypeExt[field] == item.description) {
                return;
            }
        }

        this.domain.currentSelectedRecord.caTypeExt[field] =  "";
        this.dataModified();
        this.messageDialogBoxService.show(this.getVariMessage('INVALID_NOTIFICATION_TEMPLATE'), this.enums.MESSAGE_DIALOG_BOX.OK)
            .then(() => {
                setTimeout(() => {
                    this.doFocus(field);
                }, 0);
            });
    }

    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", transitionInfo.goingToState);
                let shouldPreventStateChange = this.checkShouldPreventStateChange(transitionInfo);
                if (shouldPreventStateChange) {
                    if (!this.domain.saveDataWarningModalActive) {
                        this.domain.saveDataWarningModalActive = true;
                        this.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK)
                            .then(() => this.domain.saveDataWarningModalActive = false);
                    }
                    return false; 
                } else if (this.uiRouter.globals.current.name.includes('catypecomments')) {
                    //this.stateInfoService.getCurrentState()
                    if (!this.hasSavedAttachmentBars) {
                        let goingToState = transitionInfo.goingToState;
                        let goingToStateParams = transitionInfo.goingToStateParams;
                        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                            this.hasSavedAttachmentBars = true;
                            this.uiRouter.stateService.go(goingToState, goingToStateParams);
                        });
                        return false; 
                    }
                }
                if (!transitionInfo.goingToState.includes("app.catype")) {
                    this.domain.caTypeGridData = [];
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

    checkShouldPreventStateChange(transitionInfo) {
        let shouldPreventStateChange = false;
        let goingToState = transitionInfo.goingToState;
        let relationTabList = [ 'caTypeRelApprovalGroup', 'caTypeRelCategoryCode', 'caTypeRelCauseCode', 'caTypeRelCorrectiveAction', 'caTypeRelDefectLocation', 'caTypeRelFactoryCode', 'caTypeRelProcessCode', 'caTypeRelTaskPlanTemplate', 'caTypeRelStandardText' ];
        let caTypeTabListWithoutListAndUiConfigTab = [ 'activation', 'caTypeComments', 'codeUsage', 'caPopup', 'escalation', 'integration', 'validation', 'voidRevisionReassignment' ];
        let allowedState = [ 'app.catype.activation', 'app.catype.integration', 'app.catype.codeusage', 'app.catype.capopup', 'app.catype.escalation', 'app.catype.validation', 'app.catype.voidrevisionreassignment', 'app.catype.catypecomments' ];
        if (relationTabList.indexOf(this.name) != -1) {
            shouldPreventStateChange = this.domain.relationDataEdited;
        } else if (caTypeTabListWithoutListAndUiConfigTab.indexOf(this.name) != -1) {
            shouldPreventStateChange = this.domain.recordEdited && !allowedState.includes(goingToState);
        } else if (this.isLanguageEdited() && (!goingToState.startsWith('app.catype.catypeuiconfig') && !allowedState.includes(goingToState))) {
            shouldPreventStateChange = true;
        }
        return shouldPreventStateChange;
    }

    isLanguageEdited() {
        return this.domain.localizationService?.edited;
    }
}

export default CaTypeCommonController;
