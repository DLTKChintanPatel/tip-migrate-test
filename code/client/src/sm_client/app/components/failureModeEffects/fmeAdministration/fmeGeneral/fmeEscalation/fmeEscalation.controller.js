// LINT_TAG 20BADB5AD5AF3782D0F3C4DEAD476F9E24FF98D3B0B61C53E9769D463347BF2B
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
        this.domain.escalationDataEdited = false;
        this.domain.disabledNavigationBar = false;
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        if (this.userData && this.userData.menuAccessMap && this.userData.menuAccessMap.FMEfrmFmeEscalation1079
            && this.userData.menuAccessMap.FMEfrmFmeEscalation1079.accessType != 'N') {
            if (this.userData.menuAccessMap.FMEfrmFmeEscalation1079.accessType == 'E') {
                this.domain.screenIsViewOnly = false;
            } else {
                this.domain.screenIsViewOnly = true;
            }
        } else {
            // access state error, you shouldn't have gotten here
            this.domain.screenIsViewOnly = true;
            this.warningMessage = "You are not authorized to access FME Escalation";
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
        if (this.domain.EscalationList && this.domain.EscalationList.length > 1 && this.domain.selectedEscalationIndex > 0) {
            this.domain.selectedEscalationIndex--;
            this.domain.selectedEscalation = this.domain.EscalationList[this.domain.selectedEscalationIndex];
            this.scope.$broadcast('FME_CHANGED');
        }
    }

    nextRecord() {
        if (this.domain.EscalationList && this.domain.EscalationList.length > 1 && this.domain.selectedEscalationIndex < this.domain.EscalationList.length - 1) {
            this.domain.selectedEscalationIndex++;
            this.domain.selectedEscalation = this.domain.EscalationList[this.domain.selectedEscalationIndex];
            this.scope.$broadcast('FME_CHANGED');
        }
    }

    firstRecord() {
        if (this.domain.EscalationList && this.domain.EscalationList.length > 1) {
            this.domain.selectedEscalationIndex = 0;
            this.domain.selectedEscalation = this.domain.EscalationList[this.domain.selectedEscalationIndex];
            this.scope.$broadcast('FME_CHANGED');
        }
    }

    lastRecord() {
        if (this.domain.EscalationList && this.domain.EscalationList.length > 1) {
            this.domain.selectedEscalationIndex = this.domain.EscalationList.length - 1;
            this.domain.selectedEscalation = this.domain.EscalationList[this.domain.selectedEscalationIndex];
            this.scope.$broadcast('FME_CHANGED');
        }
    }

    allowPrev() {
        return (this.domain.EscalationList && this.domain.EscalationList.length > 0 && !this.domain.disabledNavigationBar
            && this.domain.selectedEscalationIndex > 0 );
    }

    allowNext() {
        return (this.domain.EscalationList && this.domain.EscalationList.length > 0 && !this.domain.disabledNavigationBar
            && this.domain.selectedEscalationIndex < (this.domain.EscalationList.length - 1)  );
    }
}

export default FMEEscalationController;