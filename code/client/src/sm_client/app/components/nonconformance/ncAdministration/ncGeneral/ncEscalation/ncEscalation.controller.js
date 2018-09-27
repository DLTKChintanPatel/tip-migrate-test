// LINT_TAG 710132E1DBF6BDD99C48DB1F6FDDD4720AA327C1F1C561E2AA0813EED70607BC
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';

class NcEscalationController extends ComponentController {
    constructor(name, dataService, ncescalationdomain, ncescalationservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = ncescalationdomain;
        this.ncescalationservice = ncescalationservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();

        if (this.userData.menuAccessMap.NCfrmNcEscalation199.accessType == "V" || !this.userData.menuAccessMap.NCfrmNcEscalation199.accessType) {
            this.domain.screenIsViewOnly = true;
        }
    }
    saveEscalationData(){
        this.Scope.$broadcast('SAVE_ESCALATION_DATA');
    }
    rowCancelChanges(){
        this.Scope.$broadcast('CANCEL_ESCALATION_UPDATE');
    }
    
    getCurrentDate() {
        let currentDate = new Date();
        currentDate = this.dateToFrmtDate(currentDate);
        return currentDate;
    }

    navigateToListTab() {
        this.$state.go('app.ncescalation.ncescalationlist');
    }

    navigateToResultTab() {
        this.$state.go('app.ncescalation.ncescalationresult');
    }

    //navigation
    prevRecord() {
        if (this.domain.EscalationList && this.domain.EscalationList.length > 1 && this.domain.selectedEscalationIndex > 0) {
            this.domain.selectedEscalationIndex--;
            this.domain.selectedEscalation = this.domain.EscalationList[this.domain.selectedEscalationIndex];
            this.Scope.$broadcast('NONCONFORM_CHANGED');
            //this.getContractData(this.domain.selectedEscalation)
        }
    }

    nextRecord() {
        if (this.domain.EscalationList && this.domain.EscalationList.length > 1 && this.domain.selectedEscalationIndex < this.domain.EscalationList.length - 1) {
            this.domain.selectedEscalationIndex++;
            this.domain.selectedEscalation = this.domain.EscalationList[this.domain.selectedEscalationIndex];
            this.Scope.$broadcast('NONCONFORM_CHANGED');
            //this.getContractData(this.domain.selectedEscalation)
        }

    }

    firstRecord() {
        if (this.domain.EscalationList && this.domain.EscalationList.length > 1) {
            this.domain.selectedEscalationIndex = 0;
            this.domain.selectedEscalation = this.domain.EscalationList[this.domain.selectedEscalationIndex];
            this.Scope.$broadcast('NONCONFORM_CHANGED');
            // this.getContractData(this.domain.selectedEscalation)
        }

    }

    lastRecord() {
        if (this.domain.EscalationList && this.domain.EscalationList.length > 1) {
            this.domain.selectedEscalationIndex = this.domain.EscalationList.length - 1;
            this.domain.selectedEscalation = this.domain.EscalationList[this.domain.selectedEscalationIndex];
            this.Scope.$broadcast('NONCONFORM_CHANGED');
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
export default NcEscalationController;