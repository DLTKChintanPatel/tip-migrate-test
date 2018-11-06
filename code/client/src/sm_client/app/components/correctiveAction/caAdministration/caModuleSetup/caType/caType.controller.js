// LINT_TAG F80CB1EC7D1D60B13315B3AAEEFB333DCFD6C030A679B4A5C5234708BDE81654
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
    }
}

export default CaTypeController;