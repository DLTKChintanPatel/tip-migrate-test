// LINT_TAG 26F80065BD152E49D133893181708F08AFB741E307BA3B0CB4ACD73E5B2D0C6F
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
// import GridController from '../../grid/grid.controller';
// import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../grid/grid.controller';

import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';
import { openPartFamilyFindForm } from '../../common/partFamilyFindForm/partFamilyFindForm.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openManufacturerFindForm } from '../../common/manufacturerFindForm/manufacturerFindForm.controller';
import { showInfoDrilldown } from '../../common/infoDrilldownForm/infoDrilldownForm.controller';
import lodash from 'lodash';

class RiMasterRelationController extends ComponentController {
    constructor ( name, dataService, rimasterrelationdomain, rimasterrelationservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super( name, dataService, $state, $q, $scope, messageDialogBoxService );
        this.domain = rimasterrelationdomain;
        this.Scope = $scope.vm;
        this.riMasterRelationScope = $scope;
        this.$state = $state;
        this.messageDialogBoxService = messageDialogBoxService;
        this.dataService = dataService;
        this.riMasterRelationService = rimasterrelationservice;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }
        let self = this;

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
            // self.specCritWizListGridConfig = self.getSpecCritWizListGridConfig( );
        } );
        if (!this.$state.previousState.name.includes('rimasterrelation')) {
            this.domain.riSetup = null;
            this.domain.partInformationList = null;
        }
        this.getPwAdmin();
        this.getRiSetup();
        super.activate();
        this.validateUnAuthorizedAccess("RIfrmRiMaster70");
    }

    getPwAdmin() {
        if (this.objectIsEmpty(this.domain.riPwAdmin)) {
            let params = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };

            return this.dataService.getSiPwAdmin(params)
                .then(data => {
                    $log.info('get pwadmin: ', data);
                    if (data.data.message) {
                        this.$state.go('error', {
                            "data": this.getVariMessage(data.message)
                        });
                    } else {
                        this.domain.riPwAdmin = data.data.riPwAdmin;
                    }
                });
        }
    }

    getRiSetup () {
        if ( !this.domain.riSetup ||  !this.domain.riSetup.risetupSn ) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getRiSetup( params ).then( data => {
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element( "#riMasterRelationParentWarningModal" ).modal( "show" );
                } else {
                    this.domain.riSetup = data.data.riSetup;
                }
            } );
        }
    }

    isRiMasterViewOnly() {
        let isViewOnly = false;
        if (this.domain.accessType != 'E') {
            isViewOnly = true;
        }
        return isViewOnly;
    }

    checkSaveDataFlag () {
        return this.domain.saveDataDisable;
    }

    setRecord ( record, scope ) {
        // this.domain.modifiedCritRecord = null;
        this.domain.selectedListRow = record;
        this.domain.originalRecord = angular.copy(this.domain.selectedListRow);
        this.domain.recordCreationInProcess = false;
        this.domain.dataChanged = false;
        this.domain.deleteDisable =  false;
        this.domain.createNewDisable =  false;
        this.domain.saveDataDisable = true;
        // this.domain.headerDisable = false;
        this.riMasterRelationScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
    }

    // Navigation
    prevRecord () {
        $log.info( 'prevRecord' );
        // if ( !this.checkIfUnsavedDataAvailable() ) {
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRiMasterRelRecordIndex > 0 ) {
            this.domain.currentRiMasterRelRecordIndex--;
            this.setRecord( this.domain.currentGridResults[this.domain.currentRiMasterRelRecordIndex], this.Scope );
        }
        // }
    }

    nextRecord () {
        $log.info( 'nextRecord' );
        // if ( !this.checkIfUnsavedDataAvailable() ) {
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRiMasterRelRecordIndex < this.domain.currentGridResults.length - 1 ) {
            this.domain.currentRiMasterRelRecordIndex++;
            this.setRecord( this.domain.currentGridResults[this.domain.currentRiMasterRelRecordIndex], this.Scope );
        }
        // }
    }

    firstRecord () {
        $log.info( 'firstRecord' );
        // if ( !this.checkIfUnsavedDataAvailable() ) {
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
            this.domain.currentRiMasterRelRecordIndex = 0;
            this.setRecord( this.domain.currentGridResults[this.domain.currentRiMasterRelRecordIndex], this.Scope );
        }
        // }
    }

    lastRecord () {
        $log.info( 'lastRecord' );
        // if ( !this.checkIfUnsavedDataAvailable() ) {
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
            this.domain.currentRiMasterRelRecordIndex = this.domain.currentGridResults.length - 1;
            this.setRecord( this.domain.currentGridResults[this.domain.currentRiMasterRelRecordIndex], this.Scope );
        }
        // }
    }

    disablePrev() {
        let gridSize = lodash.size(this.domain.currentGridResults);
        return gridSize <= 1 || this.domain.currentRiMasterRelRecordIndex == 0 || this.domain.recordCreationInProcess || this.domain.dataChanged;
    }

    disableNext() {
        let gridSize = lodash.size(this.domain.currentGridResults);
        return gridSize == 0 || gridSize - 1 == this.domain.currentRiMasterRelRecordIndex || this.domain.recordCreationInProcess || this.domain.dataChanged;
    }

    deleteWarning() {
        this.warningYesNoMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element( "#riMasterRelationYesNoParentWarningModal" ).modal( "show" );
        this.softWarningMessageClickYes = this.deleteRecord;
    }

    deleteRecord() {
        this.saveDataToDb(true, false);
    }

    reactivate() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].RI_MASTER_RELATION);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.saveDataToDb(false, true);
                }
            });
    }

    saveDataToDb (isDeleting, isReactivating) {
        $log.info( "saveDataToDb" );
        if (!isDeleting && !isReactivating && this.$state.current.name == "app.rimasterrelation.rimasterrelationsampling") {
            this.riMasterRelationScope.$broadcast( 'SAVE_SAMPLING_DATA' );
        } else {
            if (this.domain.selectedListRow && this.domain.selectedListRow.riMasterPk >= 0) {
                if (this.domain.selectedListRow.riMasterPk == 0 && this.domain.selectedListRow.partNumber) {
                    this.dataService.addMRUEntry('partNumberMRU', this.domain.selectedListRow.partNumber);
                }
                if (this.domain.selectedListRow.riMasterPk == 0 && this.domain.selectedListRow.supplier) {
                    this.dataService.addMRUEntry('supplierMRU', this.domain.selectedListRow.supplier);
                }
                let params = {
                    "riMaster":                 this.domain.selectedListRow,
                    "businessUnit":             this.userData.businessUnit,
                    "isCreating":               ( this.domain.selectedListRow.riMasterPk != 0 && this.domain.selectedListRow.riMasterPk > 0 ) ? false : true,
                    "isUpdating":               !isDeleting && this.domain.selectedListRow.riMasterPk > 0 ? true : false,
                    "isDeleting":               isDeleting ? true : false,
                    "isReactivating":           isReactivating ? true : false,
                    "manufacturerDisabled":     this.domain.manufacturerDisabled,
                    "partFamilyDisabled":       this.domain.partFamilyDisabled,
                    "supplierSiteCodeDisabled": this.domain.supplierSiteCodeDisabled,
                    "partNumberDisabled":       this.domain.partNumberDisabled
                };
                if (params.isCreating && !this.validateData()) {
                    return;
                }
                if (params.isCreating || params.isUpdating) {
                    params.riMaster.firstDate = this.domain.selectedListRow.firstDate ? this.dateToFrmtDate( this.domain.selectedListRow.firstDate ) : null;
                }
                this.dataService.saveUpdateDeleteRiMasterRecord( params ).then( data =>{
                    $log.info( "saveDataToDb result: ", data );
                    if ( data.data.message ) {
                        if ( data.data.message == "ACTIVE_RI_MASTER_EXIST" ) {
                            this.warningMessage = this.vari[0][data.data.message];
                            angular.element( "#riMasterRelationParentWarningModal" ).modal( "show" );
                        }  else if ( data.data.message == "DEACTIVE_RI_MASTER_EXIST" ) {
                            this.warningMessage = this.vari[0][data.data.message];
                            angular.element( "#riMasterRelationParentWarningModal" ).modal( "show" );
                        } else if ( data.data.message == "RI_MASTER_NOT_FOUND" ) {
                            this.warningMessage = this.vari[0][data.data.message];
                            angular.element( "#riMasterRelationParentWarningModal" ).modal( "show" );
                        } else if ( data.data.message == "INVALID_MANUFACTURER" ) {
                            this.warningMessage = this.vari[0][data.data.message];
                            angular.element( "#riMasterRelationParentWarningModal" ).modal( "show" );
                        } else if ( data.data.message == "INVALID_PART_FAMILY" ) {
                            this.warningMessage = this.vari[0][data.data.message];
                            angular.element( "#riMasterRelationParentWarningModal" ).modal( "show" );
                        } else {
                            this.warningMessage = data.data.message;
                            angular.element( "#riMasterRelationParentWarningModal" ).modal( "show" );
                        }
                    } else {
                        if ( params.isUpdating && !params.isReactivating) {
                            this.domain.currentGridResults[this.domain.currentRiMasterRelRecordIndex] = data.data.riMaster;
                        } else if (params.isCreating) {
                            this.domain.riMasterRelGridData.push( data.data.riMaster );
                            this.domain.currentRiMasterRelRecordIndex = this.domain.riMasterRelGridData.length - 1;
                        } else if (params.isDeleting || params.isReactivating) {
                            if ( this.domain.riMasterRelGridData && this.domain.riMasterRelGridData.length > 0 ) {
                                let rowIndex = this.domain.riMasterRelGridData.indexOf( this.domain.selectedListRow );
                                if ( rowIndex > -1 ) {
                                    this.domain.riMasterRelGridData.splice( rowIndex, 1 );
                                }
                            }
                            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 0 ) {
                                let rowIndex = this.domain.currentGridResults.indexOf( this.domain.selectedListRow );
                                if ( rowIndex > -1 ) {
                                    this.domain.currentGridResults.splice( rowIndex, 1 );
                                }
                            }
                            this.domain.selectedListRow = null;
                            this.domain.originalRecord = null;
                            this.$state.go( "app.rimasterrelation.rimasterrelationlist", {},  { "reload": 'app.rimasterrelation.rimasterrelationlist' } );
                            return;
                        }

                        this.setRecord( data.data.riMaster, this.Scope );
                    }
                });
            }
        }
    }

    validateData() {
        if ( !this.validateHeaderData())  {
            this.warningMessage = this.vari[0].ENTER_HEADER_DATA;
            angular.element( "#riMasterRelationParentWarningModal" ).modal( "show" );
            return false;
        } else if (this.domain.selectedListRow.isSkipLotModified && !this.domain.selectedListRow.skipFrequency) {
            this.warningMessage = this.vari[0].SKIP_LOTS_MUST_BE_GREATER_THAN_ZERO;
            angular.element("#riMasterRelationParentWarningModal").modal("show");
            return false;
        } else if (this.domain.selectedListRow.isSkipLotModified && !this.domain.selectedListRow.skipChngReason) {
            this.warningMessage = this.vari[0].MUST_ENTER_REASON_CHANGED_BEFORE_UPDATING;
            angular.element("#riMasterRelationParentWarningModal").modal("show");
            return false;
        }
        return true;
    }

    validateHeaderData() {
        if ((this.isEmptyOrNull( this.domain.selectedListRow.partNumber ) && !this.domain.partNumberDisabled)  ||
            (this.isEmptyOrNull( this.domain.selectedListRow.manufacturer ) && !this.domain.manufacturerDisabled) ||
            (this.isEmptyOrNull( this.domain.selectedListRow.siteCode ) && this.isEmptyOrNull( this.domain.selectedListRow.supplier ) && !this.domain.supplierSiteCodeDisabled) ||
            (this.isEmptyOrNull( this.domain.selectedListRow.partFamily ) && !this.domain.partFamilyDisabled)) {
            return false;
        }
        return true;
    }

    isEmptyOrNull ( fieldValue ) {
        if ( !fieldValue || fieldValue.trim() == "" ) {
            return true;
        }
    }

    riMasterRelationParentWarningModal() {
        if (this.warningMessage == this.vari[0].MUST_ENTER_REASON_CHANGED_BEFORE_UPDATING) {
            setTimeout(function() {
                $("#skipLotsFld").focus();
            }, 200);
        } else if (this.warningMessage == this.vari[0].SKIP_LOTS_MUST_BE_GREATER_THAN_ZERO) {
            setTimeout(function() {
                $("#skipChngReasonFld").focus();
            }, 200);
        }
    }

    createNewRecord() {
        this.domain.recordCreationInProcess = true;
        this.domain.saveDataDisable = false;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;

        this.domain.selectedListRow = {};
        this.domain.selectedListRow.isSkipLotModified = false;
        this.domain.selectedListRow.isFirstReceiptModified = false;
        this.domain.selectedListRow.isSamplingModified = false;
        this.domain.selectedListRow.rstatus = "A";
        this.domain.selectedListRow.partRevision = "";
        this.domain.selectedListRow.partNumber = "";
        this.domain.selectedListRow.manufacturer = "";
        this.domain.selectedListRow.supplier = "";
        this.domain.selectedListRow.siteCode = "";
        this.domain.selectedListRow.partFamily = "";
        this.domain.selectedListRow.businessUnit = this.userData.businessUnit;
        this.domain.selectedListRow.riMasterPk = 0;
        this.domain.selectedListRow.useAsFirstRcpt = "F";
        this.domain.selectedListRow.firstDate = null;
        this.domain.selectedListRow.forceFOnNextR = "F";
        this.domain.selectedListRow.useAsSkipLot = "T";
        this.domain.selectedListRow.allowSkipLotTmpl = "T";
        this.domain.selectedListRow.qualLotsReq = 1;

        this.riMasterRelationScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );

        if (this.$state.current.name == "app.rimasterrelation.rimasterrelationsampling" || this.$state.current.name == "app.rimasterrelation.rimasterrelationlist") {
            this.enabledDiabledHeaderFldsBasedOnRiSetup(this.domain.riSetup.autoSampKeyRel);
            this.$state.go( "app.rimasterrelation.rimasterrelationsampling", {},  { "reload": 'app.rimasterrelation.rimasterrelationsampling' } );
        } else if (this.$state.current.name == "app.rimasterrelation.rimasterrelationskiplot") {
            this.enabledDiabledHeaderFldsBasedOnRiSetup(this.domain.riSetup.skipLotKeyRel);
            this.$state.go( "app.rimasterrelation.rimasterrelationskiplot", {},  { "reload": 'app.rimasterrelation.rimasterrelationskiplot' } );
        } else if (this.$state.current.name == "app.rimasterrelation.rimasterrelationfirstreceipt") {
            this.enabledDiabledHeaderFldsBasedOnRiSetup(this.domain.riSetup.firstRcptKeyRel);
            this.$state.go( "app.rimasterrelation.rimasterrelationfirstreceipt", {},  { "reload": 'app.rimasterrelation.rimasterrelationfirstreceipt' } );
        } else {
            this.enabledDiabledHeaderFldsBasedOnRiSetup(this.domain.riSetup.autoSampKeyRel);
            this.$state.go( "app.rimasterrelation.rimasterrelationsampling", {},  { "reload": 'app.rimasterrelation.rimasterrelationsampling' } );
        }
    }

    enabledDiabledHeaderFldsBasedOnRiSetup(parameter) {
        this.domain.partNumberDisabled = false;
        if (parameter == "S") {
            this.domain.supplierSiteCodeDisabled = false;
            this.domain.partFamilyDisabled = true;
            this.domain.manufacturerDisabled = true;
        } else if (parameter == "M") {
            this.domain.supplierSiteCodeDisabled = true;
            this.domain.partFamilyDisabled = true;
            this.domain.manufacturerDisabled = false;
        } else if (parameter == "B") {
            this.domain.supplierSiteCodeDisabled = false;
            this.domain.partFamilyDisabled = true;
            this.domain.manufacturerDisabled = false;
        } else if (parameter == "O") {
            this.domain.partNumberDisabled = true;
            this.domain.supplierSiteCodeDisabled = true;
            this.domain.partFamilyDisabled = true;
            this.domain.manufacturerDisabled = false;
        } else if (parameter == "F") {
            this.domain.partNumberDisabled = true;
            this.domain.supplierSiteCodeDisabled = false;
            this.domain.partFamilyDisabled = false;
            this.domain.manufacturerDisabled = true;
        }
    }

    cancelEdit () {
        this.domain.saveDataDisable = true;
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = false;
        this.domain.recordCreationInProcess = false;
        this.domain.selectedListRow = angular.copy(this.domain.originalRecord);
        this.domain.dataChanged = false;
        // this.domain.headerFlagsReset();
        // this.domain.selectedListRow.isSkipLotModified = false;
        // this.domain.selectedListRow.isFirstReceiptModified = false;
        this.riMasterRelationScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
    }

    validateSupplierAndGetSiteCodes(checkSupplier = false) {
        if (this.domain.selectedListRow && this.domain.selectedListRow.supplier && !this.domain.supplierSiteCodeDisabled) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.domain.selectedListRow.supplier
            };
            this.dataService.getSupplierName(params).then(data => {
                if (checkSupplier && data.data.message == "Invalid Supplier") {
                    this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_SUPPLIER;
                    angular.element( "#riMasterRelationParentWarningModal" ).modal( "show" );
                } else if (checkSupplier && data.data.message && data.data.message != "Supplier Name") {
                    this.warningMessage = data.data.message ;
                    angular.element( "#riMasterRelationParentWarningModal" ).modal( "show" );
                } else {
                    this.domain.siteCodeArray = data.data.siteCodeList ? data.data.siteCodeList : [];
                    this.domain.siteCodeArray.sort();
                }
            });
        }
    }

    openPartFind () {
        if (!this.partNumberDisabled) {
            openPartNumberFindForm( this, true );
        }
    }

    partNumberFindFormGridClickOK ( rowData ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (rowData && rowData[0].partNumber) {
            this.domain.selectedListRow.partNumber = rowData[0].partNumber;
            this.domain.selectedListRow.partCriticalityCode = rowData[0].partCriticalityCode;
            this.domain.selectedListRow.partRevision = rowData[0].partRevision;
        }
    }

    partNumberFindFormClickCancel() {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
    }

    openManufacturerFindFormModal() {
        if (!this.manufacturerDisabled) {
            angular.element('#manufacturerQuery').modal('show');
            openManufacturerFindForm(this);
        }
    }

    manufacturerFindFormGridClickOK(rowData) {
        this.domain.selectedListRow.manufacturer = rowData[0].manufacturer;
        angular.element('#manufacturerQuery').modal('hide');
    }

    openPartFamilyFindFormModal() {
        if (!this.partFamilyDisabled) {
            angular.element('#partFamilyQuery').modal('show');
            openPartFamilyFindForm(this);
        }
    }
    partFamilyFindFormGridClickOK(data) {
        this.domain.selectedListRow.partFamily = data[0].partFamily;
        angular.element('#partFamilyQuery').modal('hide');
    }

    openSupplierFindFormModal() {
        if (!this.supplierSiteCodeDisabled) {
            angular.element('#supplierQuery').modal('show');
            openSupplierFindForm(this);
        }
    }

    supplierFindFormGridClickOK(supplierRowData) {
        //To differentiate incase of mutiple supplier fields, set a flag anf then assign the value
        this.domain.selectedListRow.supplier = supplierRowData.supplierNumber;
    }

    supplierDrillDownOpen() {
        this.showInfoDrilldownFrom(this.domain.selectedListRow.supplier, this.vari[0].SUPPLIER, this.enums.INFO_DRILLDOWN_TYPE.SUPPLIER, this.domain.selectedListRow.siteCode);
    }

    partNumberDrillDownOpen() {
        this.showInfoDrilldownFrom(this.domain.selectedListRow.partNumber, this.vari[0].PART_NUMBER, this.enums.INFO_DRILLDOWN_TYPE.PARTNUMBER);
    }

    showInfoDrilldownFrom(fieldData, caption, type, fieldData2) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue":  fieldData,
                "drilldownValue2": fieldData2,
                "businessUnit":    this.userData.businessUnit,
                "drilldownType":   type
            };
            setTimeout(() => {
                showInfoDrilldown(this, caption, params);
            }, 0);
        }
    }

    cleanupHandlerEvent ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( ((this.domain.dataChanged || this.domain.recordCreationInProcess) && (!super.getGoingToState().includes('rimasterrelation') || super.getGoingToState().includes('rimasterrelationlist') || super.getGoingToState().includes('rimasterrelationquery')))) {
                    event.preventDefault();
                    this.parentScope.riMasterRelationScope.vm.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#riMasterRelationParentWarningModal' ).modal( 'show' );
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }

    findPartInformation () {
        if (this.domain.selectedListRow.partNumber && this.domain.selectedListRow.partNumber != "") {
            if (!this.domain.partInformationList || this.domain.partInformationList.length <= 0) {
                let params = {
                    "businessUnit": this.userData.businessUnit
                };
                this.riMasterRelationService.getPartInformationforCurrentBU( params ).then( data =>{
                    if ( data.message ) {
                        this.warningMessage = data.message;
                        angular.element( '#partNumberQuery' ).modal( 'hide' );
                        angular.element( '#warningMess' ).modal( 'show' );
                    } else {
                        if (data.gItemMasterList.length > 0) {
                            this.domain.partInformationList = data.gItemMasterList;
                            let selectedPartList = this.domain.partInformationList.find(x => x.partNumber == this.domain.selectedListRow.partNumber);
                            this.domain.selectedListRow.partRevision = selectedPartList ? selectedPartList.partRevision : "";
                        }
                    }
                } );
            } else {
                let selectedPartList = this.domain.partInformationList.find(x => x.partNumber == this.domain.selectedListRow.partNumber);
                this.domain.selectedListRow.partRevision = selectedPartList ? selectedPartList.partRevision : "";
            }
        } else {
            this.domain.selectedListRow.partRevision = "";
        }
    }
}

export default RiMasterRelationController;
