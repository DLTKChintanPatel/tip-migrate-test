// LINT_TAG 5CB582662E3EB244DEC85E70AF27F4CB062676212F45937BB5FC7A1041F97C60
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { showInfoDrilldown } from '../../common/infoDrilldownForm/infoDrilldownForm.controller';
import { openOperationFindForm } from '../../common/operationFindForm/operationFindForm.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick, gridGetSelectedRowsDataAll } from '../../grid/grid.controller';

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

            return this.dataService.getIPPwAdmin(params)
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
                    angular.element( "#ipMasterRelationParentWarningModal" ).modal( "show" );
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
        this.domain.selectedIpMasterRec = record;
        this.domain.originalRecord = angular.copy(this.domain.selectedIpMasterRec);
        this.domain.recordCreationInProcess = false;
        this.domain.dataChanged = false;
        this.domain.deleteDisable =  false;
        this.domain.createNewDisable =  false;
        this.domain.saveDataDisable = true;

        this.ipMasterRelationScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
    }

    // Navigation
    prevRecord () {
        $log.info( 'prevRecord' );
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentIpMasterRelRecordIndex > 0 ) {
            this.domain.currentIpMasterRelRecordIndex--;
            this.setRecord( this.domain.currentGridResults[this.domain.currentIpMasterRelRecordIndex], this.Scope );
        }
    }

    nextRecord () {
        $log.info( 'nextRecord' );
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentIpMasterRelRecordIndex < this.domain.currentGridResults.length - 1 ) {
            this.domain.currentIpMasterRelRecordIndex++;
            this.setRecord( this.domain.currentGridResults[this.domain.currentIpMasterRelRecordIndex], this.Scope );
        }
    }

    firstRecord () {
        $log.info( 'firstRecord' );
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
            this.domain.currentIpMasterRelRecordIndex = 0;
            this.setRecord( this.domain.currentGridResults[this.domain.currentIpMasterRelRecordIndex], this.Scope );
        }
    }

    lastRecord () {
        $log.info( 'lastRecord' );
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
            this.domain.currentIpMasterRelRecordIndex = this.domain.currentGridResults.length - 1;
            this.setRecord( this.domain.currentGridResults[this.domain.currentIpMasterRelRecordIndex], this.Scope );
        }
    }

    allowPrev() {
        return this.domain.currentGridResults && this.domain.currentGridResults.length && this.domain.currentIpMasterRelRecordIndex > 0;
    }

    allowNext() {
        return this.domain.currentGridResults && this.domain.currentGridResults.length && this.domain.currentIpMasterRelRecordIndex < (this.domain.currentGridResults.length - 1);
    }

    deleteWarning() {
        this.warningYesNoMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element( "#ipMasterRelationYesNoParentWarningModal" ).modal( "show" );
        this.softWarningMessageClickYes = this.deleteRecord;
    }

    deleteRecord() {
        this.saveDataToDb(true, false);
    }

    saveDataToDb (isDeleting, isReactivating) {
        $log.info( "saveDataToDb" );
        if (!isDeleting && !isReactivating && this.$state.current.name == "app.ipmasterrelation.ipmasterrelationsampling") {
            this.ipMasterRelationScope.$broadcast( 'SAVE_SAMPLING_DATA' );
        } else {
            if (this.domain.selectedIpMasterRec && this.domain.selectedIpMasterRec.ipMasterPk >= 0) {
                let params = {
                    "ipMaster":       this.domain.selectedIpMasterRec,
                    "businessUnit":   this.userData.businessUnit,
                    "isDeleting":     isDeleting ? true : false,
                    "isReactivating": isReactivating ? true : false,
                };

                this.ipMasterRelationService.deleteOrReactiveIpMasterRecord( params ).then( data => {
                    $log.info( "saveDataToDb result: ", data );
                    if ( data.data.message ) {
                        this.warningMessage = data.data.message;
                        angular.element( "#ipMasterRelationParentWarningModal" ).modal( "show" );
                    } else {
                        if (params.isDeleting || params.isReactivating) {
                            if ( this.domain.ipMasterRelGridData && this.domain.ipMasterRelGridData.length > 0 ) {
                                let rowIndex = this.domain.ipMasterRelGridData.findIndex( data => data.ipMasterPk == this.domain.selectedIpMasterRec.ipMasterPk );
                                if ( rowIndex > -1 ) {
                                    this.domain.ipMasterRelGridData.splice( rowIndex, 1 );
                                }
                            }
                            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 0 ) {
                                let rowIndex = this.domain.currentGridResults.findIndex( data => data.ipMasterPk == this.domain.selectedIpMasterRec.ipMasterPk );
                                if ( rowIndex > -1 ) {
                                    this.domain.currentGridResults.splice( rowIndex, 1 );
                                }
                            }
                            if (this.domain.currentIpMasterRelRecordIndex == this.domain.currentGridResults.length) {
                                this.domain.currentIpMasterRelRecordIndex--;
                            }
                            if (this.domain.currentIpMasterRelRecordIndex >= 0 ) {
                                this.domain.selectedIpMasterRec = angular.copy(this.domain.currentGridResults[this.domain.currentIpMasterRelRecordIndex]);
                                this.domain.originalRecord = angular.copy(this.domain.selectedIpMasterRec);
                            }
                        }
                        this.setRecord( this.domain.selectedIpMasterRec, this.Scope );
                    }
                });
            }
        }
    }

    isEmptyOrNull ( fieldValue ) {
        if ( !fieldValue || fieldValue.trim() == "" ) {
            return true;
        }
    }

    createNewRecord() {
        this.domain.recordCreationInProcess = true;
        this.domain.saveDataDisable = false;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;

        this.domain.selectedIpMasterRec = {};
        this.domain.selectedIpMasterRec.isSamplingModified = false;
        this.domain.selectedIpMasterRec.rStatus = "A";
        this.domain.selectedIpMasterRec.operationCode = "";
        this.domain.selectedIpMasterRec.partNumber = "";
        this.domain.selectedIpMasterRec.businessUnit = this.userData.businessUnit;
        this.domain.selectedIpMasterRec.ipMasterPk = 0;

        this.enabledDiabledHeaderFldsBasedOnIpSetup();
        this.$state.go( "app.ipmasterrelation.ipmasterrelationsampling", {},  { "reload": 'app.ipmasterrelation.ipmasterrelationsampling' } );
    }

    enabledDiabledHeaderFldsBasedOnIpSetup() {
        this.domain.partNumberDisabled = false;
        this.domain.operationCodeDisabled = false;
    }

    cancelEdit () {
        this.domain.saveDataDisable = true;
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = false;
        this.domain.recordCreationInProcess = false;
        this.domain.selectedIpMasterRec = angular.copy(this.domain.originalRecord);
        this.domain.dataChanged = false;
        this.ipMasterRelationScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
    }

    openPartFindForm () {
        if (!this.partNumberDisabled) {
            openPartNumberFindForm( this, true );
        }
    }

    partNumberFindFormGridClickOK ( rowData ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (rowData && rowData[0].partNumber) {
            this.domain.selectedIpMasterRec.partNumber = rowData[0].partNumber;
        }
    }

    partNumberFindFormClickCancel() {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
    }

    openOperationFindForm() {
        let findFormParams = {
            "appliesTo":                 [],
            "disableAllAppliesToFields": 'T'
        };
        openOperationFindForm(this, findFormParams);
        setTimeout(() => {
            angular.element("#OperationFind").modal("show");
        }, 0);
    }

    selectOperationFind(selectRow) {
        angular.element("#OperationFind").modal("hide");
        if (selectRow && selectRow.length > 0) {
            this.domain.selectedIpMasterRec.operationCode = selectRow[0].operationCode;
        }
    }

    partNumberDrillDownOpen() {
        this.showInfoDrilldownFrom(this.domain.selectedIpMasterRec.partNumber, this.vari[0].PART_NUMBER, this.enums.INFO_DRILLDOWN_TYPE.PARTNUMBER);
    }

    showInfoDrilldownFrom(fieldData, caption, type) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue": fieldData,
                "businessUnit":   this.userData.businessUnit,
                "drilldownType":  type
            };
            setTimeout(() => {
                showInfoDrilldown(this, caption, params);
            }, 0);
        }
    }

    findPartInformation () {
        if (this.domain.selectedIpMasterRec.partNumber && this.domain.selectedIpMasterRec.partNumber != "") {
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
                            let selectedPartList = this.domain.partInformationList.find(x => x.partNumber == this.domain.selectedIpMasterRec.partNumber);
                            this.domain.selectedIpMasterRec.partRevision = selectedPartList ? selectedPartList.partRevision : "";
                        }
                    }
                } );
            } else {
                let selectedPartList = this.domain.partInformationList.find(x => x.partNumber == this.domain.selectedIpMasterRec.partNumber);
                this.domain.selectedIpMasterRec.partRevision = selectedPartList ? selectedPartList.partRevision : "";
            }
        } else {
            this.domain.selectedIpMasterRec.partRevision = "";
        }
    }
}

export default IpMasterRelationController;
