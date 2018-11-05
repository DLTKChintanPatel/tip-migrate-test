// LINT_TAG 264C8D6D348CE718A0E328A00F60A01BD8B231F4A3D85111C8513B91DF9517BC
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
        this.Scope.$broadcast('CA_TYPE_RECORD_CHANGED');
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    saveChanges() {
        this.Scope.$broadcast('SAVE_WORK_SHIFT_CHANGES');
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
        item.disableTaskPlanValue = item.disableTaskPlan == 'T' ? true : false;
        item.activateTaskPlanningDisValue = item.activateTaskPlanningDis == 'T' ? true : false;
        item.mustCompleteAssignToValue = item.mustCompleteAssignTo == 'T' ? true : false;
        item.restrictTaskCompletionValue = item.restrictTaskCompletion == 'T' ? true : false;
        item.consolidateTaskPlanValue = item.consolidateTaskPlan == 'T' ? true : false;
        item.allowTypeEditTaskPlanReqValue = item.allowTypeEditTaskPlanReq == 'T' ? true : false;
        item.editTaskPlanDateCompleteValue = item.editTaskPlanDateComplete == 'T' ? true : false;
        item.activateParallelEmailsValue = item.activateParallelEmails == 'T' ? true : false;
    }
}

export default CaTypeController;