// LINT_TAG A2F6329D93BFB25A13D8CFA276B89CB0842C2FDB37C3F34E1EDDBC64F6C244EC
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../components.controller';

class CaTypeController extends ComponentController {
    constructor(name, caTypeService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = caTypeDomain;
        this.Scope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.caTypeService = caTypeService;
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        // let accessType = this.userData.menuAccessMap.ACfrmGCaType330.accessType;
        // if (accessType == 'E') {
        //     this.readOnly = false;
        // } else {
        //     this.readOnly = true;
        // }

        if(!this.$state.previousState.name.includes("app.catype")){
            this.domain.clear();
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
        this.Scope.$broadcast('CA_TYPE_RECORD_CHANGED');
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    createMapSource() {
        this.domain.mapSource = new DevExpress.data.DataSource({
            store: this.domain.caTypeGridData.slice(),
            paginate: false
        });
    }

    dataModified() {
        this.domain.isEditMode = true;
        this.domain.saveDataDisable = false;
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
        item.editDiscDescOnDiscrepTabValue =  item.restrictCls == 'T' ? true : false;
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
        item.editDiscDescOnDiscrepTab =  item.restrictClsValue == true ? 'T' : 'F';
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
    }

    toggleHistory () {
        if(!this.domain.showHistory) {
            if(this.domain.currentSelectedRecord) {
                let params = {
                    type: this.domain.currentSelectedRecord.type,
                    businessUnit: this.domain.currentSelectedRecord.businessUnit
                };
                this.caTypeService.getCaTypeHistList(params).then(data => {
                    if(data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.showHistory = true;
                        this.domain.savedCurrentRecordIndex = this.domain.currentRecordIndex;
                        this.domain.savedCurrentSelectedRecord = this.domain.currentSelectedRecord;
                        this.domain.savedCaTypeGridOriginalData = this.domain.caTypeGridOriginalData;
                        this.domain.savedCaTypeGridData = this.domain.caTypeGridData;
                        this.domain.savedCaTypeGridResults = this.domain.caTypeGridResults;
                        this.domain.savedCaTypeFilterValue = this.domain.caTypeFilterValue;
                        this.domain.savedIsScreenReadOnly = this.domain.isScreenReadOnly;
                        let dateModifiedData = data.caTypeHistList.map(row => {
                            this.convertDataForUi(row);
                            return row;
                        });
                        this.domain.caTypeGridOriginalData = dateModifiedData;
                        this.domain.caTypeGridData = angular.copy(dateModifiedData);
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = this.domain.caTypeGridData[0];
                        this.domain.caTypeGridResults = [];
                        this.domain.caTypeFilterValue = "";
                        this.domain.isScreenReadOnly = true;
                        this.Scope.$broadcast('CA_SHOW_HISTORY_CHANGED');
                    }
                });
            }
        } else {
            this.domain.showHistory = false;
            this.domain.currentRecordIndex = this.domain.savedCurrentRecordIndex;
            this.domain.currentSelectedRecord = this.domain.savedCurrentSelectedRecord;
            this.domain.caTypeGridOriginalData = this.domain.savedCaTypeGridOriginalData;
            this.domain.caTypeGridData = this.domain.savedCaTypeGridData;
            this.domain.caTypeGridResults = this.domain.savedCaTypeGridResults;
            this.domain.caTypeFilterValue = this.domain.savedCaTypeFilterValue;
            this.domain.isScreenReadOnly = this.savedIsScreenReadOnly;
            this.Scope.$broadcast('CA_SHOW_HISTORY_CHANGED');
        }
    }
}

export default CaTypeController;