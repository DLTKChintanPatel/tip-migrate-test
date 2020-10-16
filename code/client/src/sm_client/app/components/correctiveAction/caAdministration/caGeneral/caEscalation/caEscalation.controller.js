// LINT_TAG F1ACB249BFA3A4C5731E472172B874009F9816B177D92BD7D70E7EAC6E056E0A
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';

class CaEscalationController extends ComponentController {
    constructor(name, dataService, caescalationdomain, caescalationservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = caescalationdomain;
        this.caescalationservice = caescalationservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();
        super.activate();
        if (this.userData.menuAccessMap.CAfrmCaEscalation160.accessType == "V" || !this.userData.menuAccessMap.CAfrmCaEscalation160.accessType) {
            this.domain.screenIsViewOnly = true;
        }
    }
    saveEscalationData() {
        this.Scope.$broadcast('SAVE_ESCALATION_DATA');
    }
    rowCancelChanges() {
        this.Scope.$broadcast('CANCEL_ESCALATION_UPDATE');
    }

    getCurrentDate() {
        let currentDate = new Date();
        currentDate = this.dateToFrmtDate(currentDate);
        return currentDate;
    }

    navigateToListTab() {
        this.$state.go('app.caescalation.caescalationlist');
    }

    navigateToResultTab() {
        this.$state.go('app.caescalation.caescalationresult');
    }

    //navigation
    prevRecord() {
        if (this.domain.EscalationList && this.domain.EscalationList.length > 1 && this.domain.selectedEscalationIndex > 0) {
            this.domain.selectedEscalationIndex--;
            this.domain.selectedEscalation = this.domain.EscalationList[this.domain.selectedEscalationIndex];
            this.Scope.$broadcast('CA_CHANGED');
            //this.getContractData(this.domain.selectedEscalation)
        }
    }

    nextRecord() {
        if (this.domain.EscalationList && this.domain.EscalationList.length > 1 && this.domain.selectedEscalationIndex < this.domain.EscalationList.length - 1) {
            this.domain.selectedEscalationIndex++;
            this.domain.selectedEscalation = this.domain.EscalationList[this.domain.selectedEscalationIndex];
            this.Scope.$broadcast('CA_CHANGED');
            //this.getContractData(this.domain.selectedEscalation)
        }
    }

    firstRecord() {
        if (this.domain.EscalationList && this.domain.EscalationList.length > 1) {
            this.domain.selectedEscalationIndex = 0;
            this.domain.selectedEscalation = this.domain.EscalationList[this.domain.selectedEscalationIndex];
            this.Scope.$broadcast('CA_CHANGED');
            // this.getContractData(this.domain.selectedEscalation)
        }
    }

    lastRecord() {
        if (this.domain.EscalationList && this.domain.EscalationList.length > 1) {
            this.domain.selectedEscalationIndex = this.domain.EscalationList.length - 1;
            this.domain.selectedEscalation = this.domain.EscalationList[this.domain.selectedEscalationIndex];
            this.Scope.$broadcast('CA_CHANGED');
            // this.getContractData(this.domain.selectedEscalation)
        }
    }

    allowFirst() {
        let result = (this.domain.selectedEscalationIndex > 0 ? true : false);
        if (this.domain.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowPrev() {
        let result = (this.domain.selectedEscalationIndex > 0 ? true : false);
        if (this.domain.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowNext() {
        let result = false;
        if (this.domain.EscalationList) {
            result = (this.domain.selectedEscalationIndex < (this.domain.EscalationList.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }

    allowLast() {
        let result = false;
        if (this.domain.EscalationList) {
            result = (this.domain.selectedEscalationIndex < (this.domain.EscalationList.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }
}
export default CaEscalationController;