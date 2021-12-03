// LINT_TAG 9928E1A2E1E3EBFAF1ADEDEEF6B0C0087175A47852F779A11BECCB8A5CA6AC58
'use strict';
import $log from 'hlog';
import ComponentController from '../../../components.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick, gridGetSelectedRowsDataAll } from '../../../grid/grid.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openCustomerFindForm } from '../../../common/customerFindForm/customerFindForm.controller';
import { openAssetNumberFindForm } from '../../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { openAssetFamilyFindForm } from '../../../common/assetFamilyFindForm/assetFamilyFindForm.controller';

class GageRRController extends ComponentController {
    constructor ( name, dataService, gagerrdomain, gagerrservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = gagerrdomain;
        this.Scope = $scope.vm;
        this.dialogBoxService = messageDialogBoxService;
        this.parentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.gagerrservice = gagerrservice;
        this.processReport = {};
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.customerNumberMRUValues = this.dataService.getMRUList("customerNumberMRU");
        this.domain.viewOnly = this.userData.gtData.gtAccessMap.GTfrmGageRRAnalysis231.accessType == 'E' ? false : true;

        // this.gageRRListGridContainer = this.enums.TM_SKILL_LEVEL_HISTORY_LIST_GRID_CONTAINER;
        // this.gageRRListGenericName = this.enums.TM_SKILL_LEVEL_HISTORY_LIST_GENERIC_NAME;
        // this.gageRRList = [];

        let self = this;
        $scope.$on('UPDATE_LANG', function ( ) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', ( ) => {
            $log.info("GageRRController tip:logout");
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

    markChanged() {
        this.domain.dataChanged = true;
    }
    clearChanged() {
        this.domain.dataChanged = false;
    }

    setRecord ( record, flag ) {
        // this.domain.modifiedCritRecord = null;
        this.domain.selectedListRow = record;
        this.domain.originalRecord = angular.copy(this.domain.selectedListRow);
        this.domain.recordCreationInProcess = false;
        this.clearChanged();
        // this.domain.headerDisable = false;
        switch (flag) {
            case "save":
                this.parentScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
                break;
            default:
                this.parentScope.$broadcast( 'RECORD_CHANGED' );
                this.parentScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
                break;
        }
    }

    // Navigation
    prevRecord ( flag ) {
        $log.info( 'prevRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentGageRRRecordIndex > 0 ) {
                this.domain.currentGageRRRecordIndex--;
                this.setRecord( this.domain.currentGridResults[this.domain.currentGageRRRecordIndex], flag );
            }
        }
    }

    nextRecord ( flag ) {
        $log.info( 'nextRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentGageRRRecordIndex < this.domain.currentGridResults.length - 1 ) {
                this.domain.currentGageRRRecordIndex++;
                this.setRecord( this.domain.currentGridResults[this.domain.currentGageRRRecordIndex], flag );
            }
        }
    }

    firstRecord ( flag ) {
        $log.info( 'firstRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentGageRRRecordIndex = 0;
                this.setRecord( this.domain.currentGridResults[this.domain.currentGageRRRecordIndex], flag );
            }
        }
    }

    lastRecord ( flag ) {
        $log.info( 'lastRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentGageRRRecordIndex = this.domain.currentGridResults.length - 1;
                this.setRecord( this.domain.currentGridResults[this.domain.currentGageRRRecordIndex], flag );
            }
        }
    }

    deleteWarning() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.dialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRecord();
            }
        });
    }

    deleteRecord() {
        let params = {};
        params.gtrrsn = this.domain.selectedListRow.gtrrsn;
        params.businessUnit = this.domain.selectedListRow.businessUnit;
        this.dataService.deleteGtRrRecord(params).then( data => {
            $log.info("deleteRecord result: ", data);
            if (data.data.message) {
                let warningMessage = this.getVariMessage(data.data.message);
                this.dialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.currentGridResults.splice(this.domain.currentGageRRRecordIndex, 1);
                this.domain.selectedListRow = null;
                this.domain.originalRecord = null;
                this.domain.details = null;
                this.domain.origDetails = null;
                if (this.domain.currentGridResults.length > 0) {
                    this.domain.currentGageRRRecordIndex = 0;
                    this.setRecord( this.domain.currentGridResults[this.domain.currentGageRRRecordIndex], "delete" );
                } else {
                    this.$state.go( "app.gagerr.gagerrquery", {},  { "reload": 'app.gagerr.gagerrquery' } );
                }
            }
        });
    }

    allowPrev () {
        return ( this.domain.currentGridResults && !this.domain.dataChanged && this.domain.currentGageRRRecordIndex > 0 );
    }

    allowNext () {
        return ( this.domain.currentGridResults && !this.domain.dataChanged && this.domain.currentGageRRRecordIndex < ( this.domain.currentGridResults.length - 1 ) );
    }

    isGageRRViewOnly() {
        let isViewOnly = false;
        if (this.domain.accessType != 'E' || !this.domain.selectedListRow || this.domain.selectedListRow.businessUnit != this.userData.businessUnit) {
            isViewOnly = true;
        }
        return isViewOnly;
    }

    saveDataToDb() {
        $log.info( "saveDataToDb" );
        if (this.domain.selectedListRow.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.domain.selectedListRow.partNumber);
        }
        if (this.domain.selectedListRow.customerName) {
            this.dataService.addMRUEntry('customerNumberMRU', this.domain.selectedListRow.customerName);
        }
        let params = {};
        params.header = this.domain.selectedListRow;
        params.details = this.domain.details;
        let isNew = false;
        if (!params.header.gtrrsn) {
            isNew = true;
        }

        this.dataService.saveGtRrValues(params).then( data => {
            $log.info("saveGtRrValues result: ", data);
            if (data.data.message) {
                let warningMessage = this.getVariMessage(data.data.message);
                this.dialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.clearChanged();
                this.domain.details = data.data.details;
                this.domain.origDetails = angular.copy(this.domain.details);
                if (isNew) {
                    this.domain.currentGridResults.push(data.data.header);
                    this.lastRecord( "save" );
                } else {
                    this.domain.currentGridResults[this.domain.currentGageRRRecordIndex] = data.data.header;
                    this.setRecord( this.domain.currentGridResults[this.domain.currentGageRRRecordIndex], "save" );
                }
            }
        });
    }

    createResults(sn, trial) {
        let rec = {};
        rec.businessUnit = this.userData.businessUnit;
        rec.gtrrsn = 0;
        rec.gtRrResultslPk = 0;
        rec.sessionSn = sn;
        rec.trialNumber = trial;
        return rec;
    }

    createDetail(sn) {
        let rec = {};
        rec.businessUnit = this.userData.businessUnit;
        rec.gtrrsn = 0;
        rec.gtRrDetailPk = 0;
        rec.sessionSn = sn;
        rec.trial = [];
        rec.trial.push(this.createResults(sn, 1));
        rec.trial.push(this.createResults(sn, 2));
        rec.trial.push(this.createResults(sn, 3));
        return rec;
    }

    createNewRecord() {
        this.domain.recordCreationInProcess = true;
        this.domain.dataChanged = true;

        this.domain.selectedListRow = {};
        this.domain.selectedListRow.gtRrHeaderPk = 0;
        this.domain.selectedListRow.gtrrsn = 0;
        this.domain.selectedListRow.businessUnit = this.userData.businessUnit;

        this.domain.details = [];
        this.domain.details.push(this.createDetail(1));
        this.domain.details.push(this.createDetail(2));
        this.domain.details.push(this.createDetail(3));

        this.$state.go( "app.gagerr.gagerranalysis.gagerrappraiser", {},  { "reload": 'app.gagerr.gagerranalysis.gagerrappraiser' } );
    }

    cancelEdit () {
        this.domain.dataChanged = false;
        this.domain.recordCreationInProcess = false;
        this.domain.selectedListRow = angular.copy(this.domain.originalRecord);
        if (this.domain.origDetails) {
            this.domain.details = angular.copy(this.domain.origDetails);
        }
        this.parentScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
    }

    checkIfUnsavedDataAvailable() {
        if (this.domain.dataChanged) {
            let warningMessage = this.vari[0].SAVE_DATA_WARNING;
            this.dialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    openPartNumberFindFormModal() {
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(selectedRows) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (selectedRows && selectedRows.length > 0) {
            this.domain.selectedListRow.partNumber = selectedRows[0].partNumber;
        }
    }

    openCustomerFindFormModal() {
        angular.element("#customerQuery").modal("show");
        openCustomerFindForm(this, null);
    }

    customerFindFormGridClickOK(selectedListRows) {
        angular.element("#customerQuery").modal("hide");
        if (selectedListRows && selectedListRows.length > 0) {
            this.domain.selectedListRow.customerName = selectedListRows[0].customer;
        }
    }

    openAssetNumberFindFormModal() {
        angular.element("#assetNumberQuery").modal("show");
        let gtData = {
            "gtype":         this.userData.gtData.gtype,
            "stockRoom":     this.userData.gtData.stockRoom,
            "stockRoomList": this.userData.gtData.stockRoomList,
            "readOnly":      true
        };
        openAssetNumberFindForm(this, false, gtData, null);
    }

    assetNumberFindFormGridClickOK(selectedRows) {
        angular.element('#assetNumberQuery').modal("hide");
        if (selectedRows && selectedRows.length > 0) {
            this.domain.selectedListRow.toolNum = selectedRows[0].toolNum;
            this.domain.selectedListRow.toolDesc = selectedRows[0].toolNumDesc;
            this.domain.selectedListRow.toolType = selectedRows[0].gtype;
            this.domain.selectedListRow.toolFamily = selectedRows[0].toolFamily;
        }
    }

    openAssetFamilyFindFormModal() {
        angular.element("#assetFamilyQuery").modal("show");
        openAssetFamilyFindForm(this, false);
    }

    assetFamilyFindFormGridClickOK(selectedRows) {
        angular.element('#assetFamilyQuery').modal("hide");
        if (selectedRows && selectedRows.length > 0) {
            this.domain.selectedListRow.toolFamily = selectedRows[0].toolFamily;
        }
    }

    disableDownloadReport() {
        return this.objectIsEmpty(this.domain.selectedListRow) ||
            this.domain.dataChanged ||
            !this.domain.selectedListRow.gtrrsn;
    }

    downloadReport() {
        if (this.validateRequestData()) {
            let {
                form,
                allowPrint
            } = this.constructDownloadForm('GtRRAnalysisReport');
            if (allowPrint) {
                form.submit();
            }
            document.body.removeChild(form);
        }
        return;
    }

    validateRequestData() {
        let isValid = true;
        if (!this.userData.businessUnit) {
            isValid = false;
        } else if (this.objectIsEmpty(this.domain.selectedListRow)) {
            isValid = false;
        }
        return isValid;
    }

    constructDownloadForm(reportType) {
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + "gt/get" + reportType;
        var form = document.createElement("form");
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        let allowPrint = this.addFieldsToDownloadForm(form);

        document.body.appendChild(form);

        return {
            form,
            allowPrint
        };
    }

    addFieldsToDownloadForm(form) {
        let params = this.prepParamsForReport();

        Object.keys(params).forEach(function (key) {
            var value = params[key];

            var hiddenField = document.createElement("input");
            hiddenField.setAttribute("type", "hidden");
            hiddenField.setAttribute("name", key);
            hiddenField.setAttribute("value", value);

            form.appendChild(hiddenField);
        });
        return params && params.gtrrsn;
    }

    prepParamsForReport() {
        let params = {
            ...this.processReport,
            'businessUnit': this.userData.businessUnit,
            'gtrrsn':       this.domain.selectedListRow.gtrrsn
        };
        return params;
    }
}

export default GageRRController;
