// LINT_TAG DE859E5713275C1B1881FFBA2D44D825829998AE27761881AA5DBC48A7AEF881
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
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation(this);
        super.activate();
        if (this.userData.menuAccessMap.CAfrmCaEscalation160.accessType == "V" || !this.userData.menuAccessMap.CAfrmCaEscalation160.accessType) {
            this.domain.screenIsViewOnly = true;
        } else {
            this.domain.screenIsViewOnly = false;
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