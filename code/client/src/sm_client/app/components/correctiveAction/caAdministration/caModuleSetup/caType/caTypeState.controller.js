// LINT_TAG 3F487AFA85A7C879A2E1E4741B19C1329C02882F13B0E38BBE604E3A3894E79E
'use strict';
import CaTypeController from './caType.controller'

class CaTypeStateController extends CaTypeController {
    constructor(dataService, caTypeDomain, caTypeService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('caType', caTypeService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }

    prevRecord() {
        if (this.domain.caTypeGridResults && this.domain.caTypeGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.caTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.caTypeGridResults && this.domain.caTypeGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.caTypeGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.caTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.caTypeGridResults && this.domain.caTypeGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.caTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.caTypeGridResults && this.domain.caTypeGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.caTypeGridResults.length - 1;
            this.setRecord(this.domain.caTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    createNewCaType() {
        this.domain.newRecord = true;
        this.domain.saveDataDisable = false;
        this.domain.recordEdited = true;
        this.domain.currentSelectedRecord = this.getNewCAType();
        this.$state.go('app.catype.activation');
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_REC_YES_NO;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if(response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSelectedRecord();
                }
            });
    }

    deleteSelectedRecord() {
        let params = {
            type: this.domain.currentSelectedRecord.type,
            businessUnit: this.userData.businessUnit
        }
        this.caTypeService.deleteCaTypeRecord(params).then(data => {
            if(data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        })
    }

    removeFromGrid() {
        if(this.domain.caTypeGridData.length > 0) {
            let index = this.domain.caTypeGridData.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
            if(index != -1) {
                this.domain.caTypeGridData.splice(index, 1);
                index = this.domain.caTypeGridOriginalData.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
                this.domain.caTypeGridOriginalData.splice(index, 1);
                index = this.domain.caTypeGridResults.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
                this.domain.caTypeGridResults.splice(index, 1);
                this.createMapSource();
                if(this.domain.caTypeGridResults.length > 0) {
                    if(this.domain.caTypeGridResults.length == index) {
                        index--;
                    }
                    this.domain.currentRecordIndex = index;
                    this.setRecord(this.domain.caTypeGridResults[this.domain.currentRecordIndex]);
                } else {
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                }
            }
        }
    }

    saveChanges() {
        this.convertDataForServer(this.domain.currentSelectedRecord);
        let params = {
            caTypeRecord: this.domain.currentSelectedRecord,
            businessUnit: this.userData.businessUnit,
            isNew: this.domain.newRecord
        }
        if(params.caTypeRecord.type && params.caTypeRecord.type != '') {
            this.caTypeService.updateSaveCaTypeRecord(params).then(data => {
                if(data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.currentSelectedRecordOriginalData = data.caTypeRecord;
                    this.convertDataForUi(this.domain.currentSelectedRecordOriginalData);
                    this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginalData);
                    this.updateCaTypeGridData();
                    this.clearDomainFlags();
                    this.scope.$broadcast("CA_TYPE_RECORD_CHANGED");
                }
            })
        } else {
            this.messageDialogBoxService.show("Enter CA Type", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    updateCaTypeGridData() {
        if(this.domain.currentSelectedRecordOriginalData.typeRev > 1) {
            if(this.domain.caTypeGridOriginalData && this.domain.caTypeGridOriginalData.length > 0) {
                let rowIndex = this.domain.caTypeGridOriginalData.findIndex(item => item.type == this.domain.currentSelectedRecordOriginalData.type);
                if(rowIndex != -1) {
                    this.domain.caTypeGridOriginalData[rowIndex] = this.domain.currentSelectedRecordOriginalData;
                }
            }
            if(this.domain.caTypeGridData && this.domain.caTypeGridData.length > 0) {
                let rowIndex = this.domain.caTypeGridData.findIndex(item => item.type == this.domain.currentSelectedRecordOriginalData.type);
                if(rowIndex != -1) {
                    this.domain.caTypeGridData[rowIndex] = this.domain.currentSelectedRecordOriginalData;
                    this.createMapSource();
                }
            }
            if(this.domain.caTypeGridResults && this.domain.caTypeGridResults.length > 0) {
                let rowIndex = this.domain.caTypeGridResults.findIndex(item => item.type == this.domain.currentSelectedRecordOriginalData.type);
                if(rowIndex != -1) {
                    this.domain.caTypeGridResults[rowIndex] = this.domain.currentSelectedRecordOriginalData;
                }
            }
        } else {
            this.domain.caTypeGridOriginalData.push(this.domain.currentSelectedRecordOriginalData);
            this.domain.caTypeGridData.push(this.domain.currentSelectedRecordOriginalData);
            this.domain.caTypeGridResults.push(this.domain.currentSelectedRecordOriginalData);
            this.createMapSource();
        }
    }

    cancelChanges() {
        this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginalData);
        this.clearDomainFlags();
        this.scope.$broadcast('CANCEL_CA_TYPE_CHANGES');
    }

    getNewCAType() {
        return {
            activateFirstPass: "F",
            activateFirstPassValue: false,
            activateHumanFactor: "F",
            activateHumanFactorValue: false,
            activateParallelEmails: "F",
            activateParallelEmailsValue: false,
            activateTaskPlanningDis: "F",
            activateTaskPlanningDisValue: false,
            allowCaInSrRptValue: false,
            allowPopupPrinting: "T",
            allowPortalViewWoCauseValue: false,
            allowTypeEditTaskPlanReq: "F",
            allowTypeEditTaskPlanReqValue: false,
            alwIdentEdit: "F",
            alwRvrsFromClsValue: false,
            alwVdFromClsValue: true,
            alwVdFromNewValue: true,
            alwVdFromWaValue: true,
            alwVdFromWcaValue: true,
            alwVdFromWclValue: true,
            alwVdFromWflValue: true,
            appliesToPsValue: false,
            appliesToSrValue: false,
            approveAssignmnt: null,
            attachmentGrp: 0,
            autoAssignAuthorWa: "F",
            autoAssignAuthorWaValue: false,
            autoAssignAuthorWcl: "F",
            autoAssignAuthorWclValue: false,
            autoAssignAuthorWfl: "F",
            autoAssignAuthorWflValue: false,
            businessUnit: this.userData.businessUnit,
            buyerValidate: "O",
            caShowCaDescValue: false,
            caShowCcDescValue: false,
            caTypeClass: "CP",
            //caTypePk: 44,
            calcRespWWrkday: "F",
            calcRespWWrkdayValue: false,
            calcWflDueWithDefFlwDays: "F",
            calcWflDueWithDefFlwDaysValue: false,
            categoryValidate: "O",
            commentsMtsn: 0,
            consolidateTaskPlan: "F",
            consolidateTaskPlanValue: false,
            containment: "F",
            containmentValue: false,
            contractValidate: "O",
            costValidate: "O",
            custCaNumberValidate: "O",
            custDueDateValidate: "O",
            customerNumberValidate: "O",
            dateSubmitToCustValidate: "O",
            defLocValidate: "O",
            defaultContainDays: null,
            dfltFollowupDays: null,
            dfltRespDays: null,
            disableTaskPlan: "T",
            enableTaskPlanValue: false,
            drawingNumValidate: "O",
            drawingRevValidate: "O",
            editAssocDocsWoReverseValue: false,
            editAssocPartsWoReverseValue: false,
            editCaDescOnCauseTabValue: false,
            editCaOnCauseTabValue: false,
            editCaPriorityWoReverseValue: false,
            editCatOnDiscrepTabValue: false,
            editCauseDescOnCauseTabValue: false,
            editCauseOnCauseTabValue: false,
            editCustDueDateWoReverseValue: false,
            editDateActDueOnFlwTabValue: false,
            editDateEffOnFlwTabValue: false,
            editDateExtendedWoReverseValue: false,
            editDateRespDueWoReverseValue: false,
            editDateRespRecWoReverseValue: false,
            editDateSubCustWoReverseValue: false,
            editDefLocOnDiscrepTabValue: false,
            editDiscDescOnDiscrepTabValue: false,
            editFactoryWoReverseValue: false,
            editFlwCommOnFlwTabValue: false,
            editFracasWoReverseValue: false,
            editLocationCodeWoReverseValue: true,
            editPartWoReverseValue: false,
            editPopupWoReverseDiscValue: false,
            editPopupWoReverseFlwValue: false,
            editPopupWoReverseId: "F",
            editPopupWoReverseWcaValue: false,
            editPrevDescOnCauseTabValue: false,
            editProcessOnDiscrepTabValue: false,
            editProjContWoReverseValue: false,
            editQtyEffOnFlwTabValue: false,
            editSummaryWoReverseValue: false,
            editSupplierWoReverseValue: false,
            editTaskPlanDateComplete: "F",
            editTaskPlanDateCompleteValue: false,
            editUnitEffOnFlwTabValue: false,
            editWorkCenterWoReverseValue: false,
            editWorkOrderWoReverseValue: false,
            effectiveness: "F",
            effectivenessValue: false,
            emergencyResponse: "F",
            emergencyResponseValue: false,
            enableApprovalRelationValue: false,
            enditemSnValidate: "O",
            escNotifyNew: null,
            escNotifyWa: null,
            escNotifyWca: null,
            escNotifyWcl: null,
            escNotifyWfl: null,
            escOverdueNew: null,
            escOverdueWa: null,
            escOverdueWca: null,
            escOverdueWcl: null,
            escOverdueWfl: null,
            factryCdValidate: "O",
            fillCaWcaValue: false,
            fillCatNewValue: false,
            fillCcWcaValue: false,
            fillPcNewValue: false,
            flwAssignmnt: null,
            flwAssignmntCc: null,
            forceCaDateIdentified: "F",
            forceCaSummary: "F",
            forceCostOfQuality: "F",
            forceDateActionDue: "F",
            forceInspectQty: "F",
            forceLotQty: "F",
            forceNcQty: "F",
            forceProcessDis: null,
            forceReassignCommentValue: false,
            forceReverseCommentValue: false,
            frcCmpltCaPop: "F",
            frcCmpltDisPop: "F",
            frcCmpltFlwPop: "F",
            frcCmpltIdnPop: "F",
            frcDsplyCaPop: "F",
            frcDsplyDisPop: "F",
            frcDsplyFlwPop: "F",
            frcDsplyIdnPop: "F",
            ignorePredecessor: "F",
            limitReassignToAuthorValue: false,
            locationValidate: "O",
            lockBuyerFld: "T",
            lockCaLotQty: "T",
            lockCaQtyInsp: "T",
            lockCaQtyNc: "T",
            lockCategoryFld: "F",
            lockContractFld: "F",
            lockCustomerNumber: "F",
            lockDateCreated: "T",
            lockDefLocFld: "F",
            lockHumanFactorCategory: "F",
            lockLocationFld: "T",
            lockPlannerFld: "F",
            lockPnFld: "F",
            lockPoFld: "F",
            lockPoLineFld: "F",
            lockPriorityFld: "F",
            lockProcessFld: "F",
            lockProgramFld: "F",
            lockProjectFld: "F",
            lockSiteCode: "T",
            lockSupplierFld: "F",
            lockWorkCntrFld: "F",
            lockWorkSupervisorFld: "F",
            lotNumValidate: "O",
            manPartNumValidate: "O",
            mslLevelValidate: "O",
            mustCompleteAssignTo: "F",
            mustCompleteAssignToValue: false,
            mustEnterCaDesc: "N",
            mustEnterCauseDesc: "N",
            mustEnterContainmentText: "F",
            mustEnterContainmentTextValue: false,
            mustEnterDiscrepancyDesc: "N",
            mustEnterEffectivenessText: "F",
            mustEnterEffectivenessTextValue: false,
            mustEnterPaDesc: "N",
            partCriticalityValidate: "O",
            plannerValidate: "O",
            pnValidate: "O",
            poNumberValidate: "O",
            printCaPopup: "F",
            printDisPopup: "F",
            printFlwPopup: "F",
            printIdnPopup: "F",
            priorityRatingValidate: "N",
            priorityValidate: "O",
            processValidate: "O",
            productGroupValidate: "O",
            productSubGroupValidate: "O",
            programValidate: "O",
            projectValidate: "O",
            promptDateExtendedComment: "F",
            quantityValidate: "O",
            reasCmntPrmptValue: false,
            reqFollowupComment: "N",
            reqFollowupCommentTask: "N",
            requireCanumber: "N",
            requireDateExtendedComment: "F",
            resetEscIfReassignValue: true,
            restrictClsValue: false,
            restrictTaskCompletion: "F",
            restrictTaskCompletionValue: false,
            //revDate: 1541366198000,
            //revDateText: "11/05/2018 03:16:38 am",
            rvrsCmntPrmptValue: false,
            salesOrdLineNumValidate: "O",
            salesOrdNumValidate: "O",
            siteCodeValidate: "O",
            snValidate: "O",
            subtierSupplierValidate: "N",
            supplierPartValidate: "O",
            type: "",
            typeCaPopup: 0,
            typeDesc: null,
            typeDisPopup: 0,
            typeFlwPopup: 0,
            typeIdnPopup: 0,
            typeOrder: null,
            //typeRev: 1,
            typeStyle: "S",
            useCaToCaValue: false,
            useCaToCategoryValue: false,
            useCaToCcValue: false,
            useCaToDefectLocationValue: false,
            useCaToProcessValue: false,
            useCaToStdTextValue: false,
            useCaTypeToFactoryValue: false,
            useDateResponseReceivedValue: false,
            useProjectToProgramValue: false,
            useRiskAssessment: "F",
            useRiskAssessmentValue: false,
            validateFracasIdentifier: "O",
            validateHumanFactorCategory: "O",
            waitClsAssignmnt: null,
            waitClsAssignmntCc: null,
            wcValidate: "O",
            wcaAssignmnt: null,
            wcaAssignmntCc: null,
            //whoModified: this.userData.loginId,
            woValidate: "O",
            workSupervisorValidate: "O",
        }
    }
}

export default CaTypeStateController;
