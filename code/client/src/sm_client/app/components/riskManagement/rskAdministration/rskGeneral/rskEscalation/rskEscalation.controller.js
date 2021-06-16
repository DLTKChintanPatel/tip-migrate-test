// LINT_TAG C7BAD8087452483AFA76847305E685C9CB629453749750BA626431BE46EE10AE
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';

class RSKEscalationController extends ComponentController {
    constructor(name, dataService, rskescalationdomain, rskescalationservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = rskescalationdomain;
        this.rskescalationservice = rskescalationservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.scope = $scope;
        this.domain.escalationDataEdited = false;
        this.domain.disabledNavigationBar = false;
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        if (this.userData && this.userData.menuAccessMap && this.userData.menuAccessMap.RSKfrmRskEscalation1121
            && this.userData.menuAccessMap.RSKfrmRskEscalation1121.accessType != 'N') {
            if (this.userData.menuAccessMap.RSKfrmRskEscalation1121.accessType == 'E') {
                this.domain.screenIsViewOnly = false;
            } else {
                this.domain.screenIsViewOnly = true;
            }
        } else {
            // access state error, you shouldn't have gotten here
            this.domain.screenIsViewOnly = true;
            this.warningMessage = "You are not authorized to access RSK Escalation";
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
        this.$state.go('app.rskescalation.rskescalationlist');
    }

    navigateToResultTab() {
        this.$state.go('app.rskescalation.rskescalationresult');
    }

    //navigation
    prevRecord() {
        if (this.domain.EscalationList && this.domain.EscalationList.length > 1 && this.domain.selectedEscalationIndex > 0) {
            this.domain.selectedEscalationIndex--;
            this.domain.selectedEscalation = this.domain.EscalationList[this.domain.selectedEscalationIndex];
            this.scope.$broadcast('RSK_CHANGED');
        }
    }

    nextRecord() {
        if (this.domain.EscalationList && this.domain.EscalationList.length > 1 && this.domain.selectedEscalationIndex < this.domain.EscalationList.length - 1) {
            this.domain.selectedEscalationIndex++;
            this.domain.selectedEscalation = this.domain.EscalationList[this.domain.selectedEscalationIndex];
            this.scope.$broadcast('RSK_CHANGED');
        }
    }

    firstRecord() {
        if (this.domain.EscalationList && this.domain.EscalationList.length > 1) {
            this.domain.selectedEscalationIndex = 0;
            this.domain.selectedEscalation = this.domain.EscalationList[this.domain.selectedEscalationIndex];
            this.scope.$broadcast('RSK_CHANGED');
        }
    }

    lastRecord() {
        if (this.domain.EscalationList && this.domain.EscalationList.length > 1) {
            this.domain.selectedEscalationIndex = this.domain.EscalationList.length - 1;
            this.domain.selectedEscalation = this.domain.EscalationList[this.domain.selectedEscalationIndex];
            this.scope.$broadcast('RSK_CHANGED');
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

export default RSKEscalationController;