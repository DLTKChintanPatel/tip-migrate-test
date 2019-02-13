// LINT_TAG F7EBC51A8E2E3D4899976090DE0F7BE0C52FCA9558A043ACCD7B216B8B057999
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../components.controller';
//import GridController from '../../../../grid/grid.controller';

class DMVoidDocumentController extends ComponentController {
    constructor(name, dataService, dmvoiddocumentdomain, dmvoiddocumentservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = dmvoiddocumentdomain;
        this.dmvoiddocumentservice = dmvoiddocumentservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();

        // if (this.userData.menuAccessMap.NCfrmNcVoidDocument199.accessType == "V" || !this.userData.menuAccessMap.NCfrmNcVoidDocument199.accessType) {
        //     this.domain.screenIsViewOnly = true;
        // }
        if (this.userData.menuAccessMap.DMfrmDmVoid657) {
            if (this.userData.menuAccessMap.DMfrmDmVoid657.accessType == "E") {
                this.domain.viewOnly = false;
                this.domain.createNewDisable = false;
            } else if (this.userData.menuAccessMap.DMfrmDmVoid657.accessType == "V") {
                this.domain.viewOnly = true;
                this.domain.createNewDisable = true;
            }
        }
    }
    saveVoidDocumentData(){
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
        this.$state.go('app.dmvoiddocument.dmvoiddocumentlist');
    }

    navigateToFormViewTab() {
        this.$state.go('app.dmvoiddocument.dmvoiddocumentformview');
    }

    //navigation
    prevRecord() {
        if (this.domain.currentGridDataResults && this.domain.currentGridDataResults.length > 1 && this.domain.selectedVoidDocumentIndex > 0) {
            this.domain.selectedVoidDocumentIndex--;
            this.domain.selectedVoidDocument = this.domain.currentGridDataResults[this.domain.selectedVoidDocumentIndex];
            this.Scope.$broadcast('DM_VOID_DOCUMENT_RECORD_CHANGED');
            //this.getContractData(this.domain.selectedVoidDocument)
        }
    }

    nextRecord() {
        if (this.domain.currentGridDataResults && this.domain.currentGridDataResults.length > 1 && this.domain.selectedVoidDocumentIndex < this.domain.currentGridDataResults.length - 1) {
            this.domain.selectedVoidDocumentIndex++;
            this.domain.selectedVoidDocument = this.domain.currentGridDataResults[this.domain.selectedVoidDocumentIndex];
            this.Scope.$broadcast('DM_VOID_DOCUMENT_RECORD_CHANGED');
            //this.getContractData(this.domain.selectedVoidDocument)
        }

    }

    firstRecord() {
        if (this.domain.currentGridDataResults && this.domain.currentGridDataResults.length > 1) {
            this.domain.selectedVoidDocumentIndex = 0;
            this.domain.selectedVoidDocument = this.domain.currentGridDataResults[this.domain.selectedVoidDocumentIndex];
            this.Scope.$broadcast('DM_VOID_DOCUMENT_RECORD_CHANGED');
            // this.getContractData(this.domain.selectedVoidDocument)
        }

    }

    lastRecord() {
        if (this.domain.currentGridDataResults && this.domain.currentGridDataResults.length > 1) {
            this.domain.selectedVoidDocumentIndex = this.domain.currentGridDataResults.length - 1;
            this.domain.selectedVoidDocument = this.domain.currentGridDataResults[this.domain.selectedVoidDocumentIndex];
            this.Scope.$broadcast('DM_VOID_DOCUMENT_RECORD_CHANGED');
            // this.getContractData(this.domain.selectedVoidDocument)
        }
    }

    allowFirst() {
        let result = (this.domain.selectedVoidDocumentIndex > 0 ? true : false);
        if (this.domain.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowPrev() {
        let result = (this.domain.selectedVoidDocumentIndex > 0 ? true : false);
        if (this.domain.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowNext() {
        let result = false;
        if (this.domain.currentGridDataResults) {
            result = (this.domain.selectedVoidDocumentIndex < (this.domain.currentGridDataResults.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }

    allowLast() {
        let result = false;
        if (this.domain.currentGridDataResults) {
            result = (this.domain.selectedVoidDocumentIndex < (this.domain.currentGridDataResults.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }
}
export default DMVoidDocumentController;