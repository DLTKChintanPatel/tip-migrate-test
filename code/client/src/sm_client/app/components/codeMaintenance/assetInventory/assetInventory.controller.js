// LINT_TAG 8FB0CC792D6CA54859CC6ED9E7272D75D0F8D075CC4BDAAEF2A01E17EDEC5DA
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';
import { openAssetNumberFindForm } from '../../common/assetNumberFindForm/assetNumberFindForm.controller';

class AssetInventoryController extends CodeMaintenanceController {
    constructor(assetinventoryservice, dataService, $state, assetinventorydomain, $stateParams, $q, $scope) {
        super('assetsStatus', dataService, assetinventorydomain, $state, $stateParams, $q, $scope);
        this.stateName = $state.current.name;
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

        super.activate();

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
        $scope.$on('AssetStateChange', function( event, data ) {
            self.stateName = data;
        });
    }

    inputToolOption() {
        this.segmentScope.$broadcast('TOOL_ENTERED');
    }

    createNewSegment() {
        this.domain.newRecord = true;
        this.segmentScope.$broadcast('CREATE_DATA');
    }

    deleteSegment() {
        this.segmentScope.$broadcast('DELETE_DATA');
    }

    cancelData() {
        this.domain.newRecord = false;
        this.segmentScope.$broadcast('CANCEL_DATA');
    }

    prevRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.currentGridResults && !this.domain.newRecord && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.currentGridResults && !this.domain.newRecord && this.domain.currentRecordIndex < ( this.domain.currentGridResults.length - 1 ) ) ? true : false;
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

    // openPartNumFindForm() {
    //     openPartNumberFindForm(this, true);
    // }

    // partNumberFindFormGridClickOK(selectedRow) {
    //     angular.element('#partNumberQuery').modal('hide');
    //     angular.element( '#productTabId' ).trigger( 'click' );
    //     this.domain.partNumber = selectedRow[0].partNumber;
    // }

    openToolNumberFindForm() {
        angular.element("#assetNumberQuery").modal("show");
        let gtData = {
            "gtype":         this.userData.gtData.gtype,
            "stockRoom":     this.userData.gtData.stockRoom,
            "stockRoomList": this.userData.gtData.stockRoomList,
            "readOnly":      true
        };
        openAssetNumberFindForm(this, false, gtData, null);
    }

    assetNumberFindFormGridClickOK(rows) {
        angular.element('#assetNumberQuery').modal('hide');
        this.domain.toolNum = rows[0].toolNum;
    }

    showInfoTypeWarningMessage(message) {
        this.domain.infoMessage = this.getVariMessage(message);
        angular.element('#infoMessAssetInventory').modal('show');
    }
}

export default AssetInventoryController;
