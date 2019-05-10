// LINT_TAG 1D5F9AC9A3ACAEE7BE52F75AEF85FC7E9C29DFAADEC2CC12D7CEFEAE4393DBB5
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';

class AssetInventoryController extends CodeMaintenanceController {
    constructor(assetinventoryservice, dataService, $state, assetinventorydomain, $stateParams, $q, $scope) {
        super('assetsStatus', dataService, assetinventorydomain, $state, $stateParams, $q, $scope);
        this.domain = assetinventorydomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.assetInventoryService = assetinventoryservice;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        if ($stateParams && $stateParams.accessType && $stateParams.accessType == "E") {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function ( ) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', ( ) => {
            $log.info("OperationCodeController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    triggerSave() {
        this.segmentScope.$broadcast('SAVE_DATA');
    }

    saveData() {
        //save record
    }

    deleteSegment() {
        //delete record
    }

    cancelData() {
        if (this.domain.newRecord) {
            if (this.domain.currentSelectedRecord) {
                this.domain.saveCancel();
                this.segmentScope.$broadcast('CANCEL_DATA');
            } else {
                this.domain.saveCancel();
                this.navToQueryTab();
            }
        } else {
            this.domain.saveCancel();
            this.segmentScope.$broadcast('CANCEL_DATA');
        }
    }

    createNewSegment() {
        this.domain.createRecord();
        this.navToFormViewTab();
        this.segmentScope.$broadcast('CREATE_DATA');
    }

    triggerDelete() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#cmWarningDelete').modal('show');
    }

    prevRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex < this.domain.originalGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.originalGridData.length - 1;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.originalGridData.length - 1 ) ) ? true : false;
    }

    navToListTab() {
        this.$state.go('app.assetinventory.assetinventorylist');
    }

    navToQueryTab() {
        this.$state.go('app.assetinventory.assetinventoryquery');
    }

    navToFormViewTab() {
        this.$state.go('app.assetinventory.assetinventoryquery');
    }

    convertCheckbox(value) {
        if (value == true) {
            return 'T';
        } else if (value == false) {
            return 'F';
        } else {
            return null;
        }
    }

    saveUpdateAssetInventory(params) {
        return this.dataService.saveUpdateAssetInventory(params).then(result => result.data);
    }

    deleteAssetInventory(params) {
        return this.dataService.deleteAssetInventory(params).then(result => result.data);
    }

    defaultAllDisabled() {
        if (this.domain.viewOnly) {
            return true;
        }
        if (this.domain.defaultAll == undefined) {
            return true;
        }
        return false;
    }

    defaultAllStatus() {
        this.segmentScope.$broadcast('DEFAULT_UPDATE');
    }

    openPartNumFindForm() {
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(selectedRow) {
        angular.element('#partNumberQuery').modal('hide');
        angular.element( '#productTabId' ).trigger( 'click' );
        this.partNumber = selectedRow[0].partNumber;
    }
}

export default AssetInventoryController;
