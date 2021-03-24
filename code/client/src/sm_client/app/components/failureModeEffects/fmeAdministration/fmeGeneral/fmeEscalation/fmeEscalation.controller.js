// LINT_TAG 1141AB41FEF2928A4B231362751B0DFAE9E65ED2CB7AA4CE8602C8BA57AA1650
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';

class FMEEscalationController extends ComponentController {
    constructor(name, dataService, fmeescalationdomain, fmeescalationservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = fmeescalationdomain;
        this.fmeescalationservice = fmeescalationservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.scope = $scope;
        this.timeout = $timeout;
        this.domain.escalationDataEdited = false;
        this.domain.disabledNavigationBar = false;
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        let menuAccess = this.getMenuAccess('FMEfrmEmeEscalation');

        if (menuAccess.accessType != 'N') {
            if (menuAccess.accessType == 'E') {
                this.domain.screenIsViewOnly = false;
            } else {
                this.domain.screenIsViewOnly = true;
            }
        } else {
            // access state error, you shouldn't have gotten here
            this.domain.screenIsViewOnly = true;
            this.warningMessage = this.getVariMessage('NOT_AUTHORIZED');
            this.$state.go('error', { "data": this.warningMessage });
        }
    }

    saveEscalationData() {
        this.scope.$broadcast('SAVE_ESCALATION_DATA');
    }

    rowCancelChanges() {
        this.scope.$broadcast('CANCEL_ESCALATION_UPDATE');
    }

    navigateToListTab() {
        this.$state.go('app.fmeescalation.fmeescalationlist');
    }

    navigateToResultTab() {
        this.$state.go('app.fmeescalation.fmeescalationresult');
    }

    //navigation
    prevRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
            this.scope.$broadcast('FME_CHANGED');
        }
    }

    nextRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
            this.scope.$broadcast('FME_CHANGED');
        }
    }

    firstRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
            this.scope.$broadcast('FME_CHANGED');
        }
    }

    lastRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
            this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
            this.scope.$broadcast('FME_CHANGED');
        }
    }

    allowPrev() {
        return (this.domain.currentGridResults && this.domain.currentGridResults.length > 0 && !this.domain.disabledNavigationBar
            && this.domain.currentRecordIndex > 0 );
    }

    allowNext() {
        return (this.domain.currentGridResults && this.domain.currentGridResults.length > 0 && !this.domain.disabledNavigationBar
            && this.domain.currentRecordIndex < (this.domain.currentGridResults.length - 1)  );
    }

    allowSaveCancel () {
        return this.domain.escalationDataEdited && !this.domain.screenIsViewOnly
            && this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
    }
}

export default FMEEscalationController;