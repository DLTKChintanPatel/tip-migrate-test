// LINT_TAG 4A054B385CF08C6E1DCD1A803E19DAE127359772C64F3AA4D407ACA5F63744AD
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
// import GridController from '../../grid/grid.controller';
// import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../grid/grid.controller';

import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { showInfoDrilldown } from '../../common/infoDrilldownForm/infoDrilldownForm.controller';

class IpMasterRelationController extends ComponentController {
    constructor ( name, dataService, ipmasterrelationdomain, ipmasterrelationservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = ipmasterrelationdomain;
        this.Scope = $scope.vm;
        this.ipMasterRelationScope = $scope;
        this.$state = $state;
        this.dataService = dataService;
        this.ipMasterRelationService = ipmasterrelationservice;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }
        let self = this;

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
            // self.specCritWizListGridConfig = self.getSpecCritWizListGridConfig( );
        } );
        if (!this.$state.previousState.name.includes('ipmasterrelation')) {
            this.domain.ipSetup = null;
            this.domain.partInformationList = null;
        }
        this.getPwAdmin();
        this.getIpSetup();
        super.activate();
    }

    getPwAdmin() {
        if (this.objectIsEmpty(this.domain.ipPwAdmin)) {
            let params = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };

            return this.dataService.getIPPwAdmin(params) /// It was SI
                .then(data => {
                    $log.info('get pwadmin: ', data);
                    if (data.data.message) {
                        this.$state.go('error', {
                            "data": this.getVariMessage(data.message)
                        });
                    } else {
                        this.domain.ipPwAdmin = data.data.ipPwAdmin;
                    }
                });
        }
    }

    getIpSetup () {
        if ( !this.domain.ipSetup ||  !this.domain.ipSetup.ipsetupSn ) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getIpSetup( params ).then( data => {
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element( "#riMasterRelationParentWarningModal" ).modal( "show" );
                } else {
                    this.domain.ipSetup = data.data.ipSetup;
                }
            } );
        }
    }

    isIpMasterViewOnly() {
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
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentIpMasterRelRecordIndex > 0 ) {
            this.domain.currentIpMasterRelRecordIndex--;
            this.setRecord( this.domain.currentGridResults[this.domain.currentIpMasterRelRecordIndex], this.Scope );
        }
        // }
    }

    nextRecord () {
        $log.info( 'nextRecord' );
        // if ( !this.checkIfUnsavedDataAvailable() ) {
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentIpMasterRelRecordIndex < this.domain.currentGridResults.length - 1 ) {
            this.domain.currentIpMasterRelRecordIndex++;
            this.setRecord( this.domain.currentGridResults[this.domain.currentIpMasterRelRecordIndex], this.Scope );
        }
        // }
    }

    firstRecord () {
        $log.info( 'firstRecord' );
        // if ( !this.checkIfUnsavedDataAvailable() ) {
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
            this.domain.currentIpMasterRelRecordIndex = 0;
            this.setRecord( this.domain.currentGridResults[this.domain.currentIpMasterRelRecordIndex], this.Scope );
        }
        // }
    }

    lastRecord () {
        $log.info( 'lastRecord' );
        // if ( !this.checkIfUnsavedDataAvailable() ) {
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
            this.domain.currentIpMasterRelRecordIndex = this.domain.currentGridResults.length - 1;
            this.setRecord( this.domain.currentGridResults[this.domain.currentIpMasterRelRecordIndex], this.Scope );
        }
        // }
    }

    deleteWarning() {
        this.warningYesNoMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element( "#riMasterRelationYesNoParentWarningModal" ).modal( "show" );
        this.softWarningMessageClickYes = this.deleteRecord;
    }

    deleteRecord() {
        this.saveDataToDb(true, false);
    }

    saveDataToDb (isDeleting, isReactivating) {
        $log.info( "saveDataToDb" );
        if (!isDeleting && !isReactivating && this.$state.current.name == "app.ipmasterrelation.ipmasterrelationsampling") {
            this.riMasterRelationScope.$broadcast( 'SAVE_SAMPLING_DATA' );
        } else {
            if (this.domain.selectedListRow && this.domain.selectedListRow.ipMasterPk >= 0) {
                let params = {
                    "ipMaster":                 this.domain.selectedListRow,
                    "businessUnit":             this.userData.businessUnit,
                    "isCreating":               ( this.domain.selectedListRow.riMasterPk != 0 && this.domain.selectedListRow.riMasterPk > 0 ) ? false : true,
                    "isUpdating":               !isDeleting && this.domain.selectedListRow.riMasterPk > 0 ? true : false,
                    "isDeleting":               isDeleting ? true : false,
                    "isReactivating":           isReactivating ? true : false,
                    "partNumberDisabled":       this.domain.partNumberDisabled
                };
                if (params.isCreating && !this.validateData()) {
                    return;
                }
                if (params.isCreating || params.isUpdating) {
                    params.ipMaster.firstDate = this.domain.selectedListRow.firstDate ? this.dateToFrmtDate( this.domain.selectedListRow.firstDate ) : null;
                }
                this.dataService.saveUpdateDeleteIpMasterRecord( params ).then( data =>{
                    $log.info( "saveDataToDb result: ", data );
                    if ( data.data.message ) {
                       /// Show msg here
                    } else {
                        if ( params.isUpdating && !params.isReactivating) {
                            this.domain.currentGridResults[this.domain.currentIpMasterRelRecordIndex] = data.data.ipMaster;
                        } else if (params.isCreating) {
                            this.domain.ipMasterRelGridData.push( data.data.ipMaster );
                            this.domain.currentIpMasterRelRecordIndex = this.domain.ipMasterRelGridData.length - 1;
                        } else if (params.isDeleting || params.isReactivating) {
                            if ( this.domain.ipMasterRelGridData && this.domain.ipMasterRelGridData.length > 0 ) {
                                let rowIndex = this.domain.ipMasterRelGridData.indexOf( this.domain.selectedListRow );
                                if ( rowIndex > -1 ) {
                                    this.domain.ipMasterRelGridData.splice( rowIndex, 1 );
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
                            this.$state.go( "app.ipmasterrelation.ipmasterrelationlist", {},  { "reload": 'app.ipmasterrelation.ipmasterrelationlist' } );
                            return;
                        }

                        this.setRecord( data.data.ipMaster, this.Scope );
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
        } else if (this.domain.selectedListRow.isSkipLotModified && !this.domain.selectedListRow.skipChngReason) {
            this.warningMessage = this.vari[0].MUST_ENTER_REASON_CHANGED_BEFORE_UPDATING;
            angular.element("#riMasterRelationParentWarningModal").modal("show");
            return false;
        }
        return true;
    }

    validateHeaderData() {
        if ((this.isEmptyOrNull( this.domain.selectedListRow.partNumber ) && !this.domain.partNumberDisabled)) {
            return false;
        }
        return true;
    }

    isEmptyOrNull ( fieldValue ) {
        if ( !fieldValue || fieldValue.trim() == "" ) {
            return true;
        }
    }
    /*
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
    } */ // Paused Need to verify whether to add or not

    createNewRecord() {
        this.domain.recordCreationInProcess = true;
        this.domain.saveDataDisable = false;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;

        this.domain.selectedListRow = {};
        this.domain.selectedListRow.isSamplingModified = false;
        this.domain.selectedListRow.rstatus = "A";
        this.domain.selectedListRow.operationCode = "";
        this.domain.selectedListRow.partNumber = "";
        this.domain.selectedListRow.businessUnit = this.userData.businessUnit;
        this.domain.selectedListRow.ipMasterPk = 0;

        this.enabledDiabledHeaderFldsBasedOnIpSetup(this.domain.ipSetup.autoSampKeyRel);
        this.$state.go( "app.rimasterrelation.rimasterrelationsampling", {},  { "reload": 'app.rimasterrelation.rimasterrelationsampling' } );
        
    }

    enabledDiabledHeaderFldsBasedOnIpSetup(parameter) {
        this.domain.partNumberDisabled = false;
        this.domain.operationCodeDisabled = false;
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
        this.ipMasterRelationScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
    }
    /*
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
    } */

    openPartFind () {
        if (!this.partNumberDisabled) {
            openPartNumberFindForm( this, true );
        }
    }

    partNumberFindFormGridClickOK ( rowData ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (rowData && rowData[0].partNumber) {
            this.domain.selectedListRow.partNumber = rowData[0].partNumber;
        }
    }

    partNumberFindFormClickCancel() {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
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
                if ( this.domain.dataChanged) {
                    event.preventDefault();
                    this.parentScope.ipMasterRelationScope.vm.warningMessage = this.vari[0].SAVE_DATA_WARNING;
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
                this.ipMasterRelationService.getPartInformationforCurrentBU( params ).then( data =>{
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

export default IpMasterRelationController;
