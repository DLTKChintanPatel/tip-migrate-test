// LINT_TAG DDFA54550C525B3FA652625C8407F9523EA52BA4103FF95C929575B4A64AD6AA
'use strict';
import $log from 'hlog';
import ComponentController from '../../../components.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick, gridGetSelectedRowsDataAll } from '../../../grid/grid.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../attachmentBar/attachmentBar';

class InternalCustSerialNumRelController extends ComponentController {
    constructor ( name, dataService, internalcustserialnumreldomain, internalcustserialnumrelservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = internalcustserialnumreldomain;
        this.Scope = $scope.vm;
        this.parentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.internalcustserialnumrelservice = internalcustserialnumrelservice;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.dataService.returnLanguage();
        this.domain.allAttachmentBarSettings = [];
        this.validateUnAuthorizedAccess('SNfrmSNInternal5');
        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function ( ) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', ( ) => {
            $log.info("InternalCustSerialNumRelController tip:logout");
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
        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.dataModified && !this.domain.saveDataDisable) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessassetRepairFormView').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );

        this.getPwadmin();

        super.activate();
    }

    //get SN PwAdmin Data
    getPwadmin () {
        if (!this.domain.snPwadmin || !this.domain.snPwadmin.businessUnit) {
            let params = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };
            return this.dataService.getSnPwAdmin( params )
                .then( data => {
                    $log.info( 'getSnPwAdmin: ', data.data );
                    if ( data.data.message ) {
                        this.warningMessage = data.data.message;
                        angular.element( "#internalCustSerialNumRelParentWarningModal" ).modal( "show" );
                    } else {
                        this.domain.snPwadmin = data.data.snPwadmin;
                    }
                } );
        }
    }

    checkSaveDataFlag () {
        return this.domain.saveDataDisable;
    }

    setRecord (record, scope, doBroadcast = true) {
        this.domain.selectedListRow = record;
        this.domain.originalRecord = angular.copy(this.domain.selectedListRow);
        this.domain.dataChanged = false;
        this.domain.deleteDisable =  false;
        this.domain.createNewDisable =  false;
        this.domain.saveDataDisable = true;
        if (doBroadcast) {
            this.parentScope.$broadcast('RECORD_CHANGED_OR_SAVED_OR_CANCELED');
        }
    }

    // Navigation
    prevRecord () {
        $log.info( 'prevRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentInternalCustSerialNumRelRecordIndex > 0 ) {
                this.domain.currentInternalCustSerialNumRelRecordIndex--;
                this.setRecord( this.domain.currentGridResults[this.domain.currentInternalCustSerialNumRelRecordIndex], this.Scope );
            }
        }
    }

    nextRecord () {
        $log.info( 'nextRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentInternalCustSerialNumRelRecordIndex < this.domain.currentGridResults.length - 1 ) {
                this.domain.currentInternalCustSerialNumRelRecordIndex++;
                this.setRecord( this.domain.currentGridResults[this.domain.currentInternalCustSerialNumRelRecordIndex], this.Scope );
            }
        }
    }

    firstRecord () {
        $log.info( 'firstRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentInternalCustSerialNumRelRecordIndex = 0;
                this.setRecord( this.domain.currentGridResults[this.domain.currentInternalCustSerialNumRelRecordIndex], this.Scope );
            }
        }
    }

    lastRecord () {
        $log.info( 'lastRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentInternalCustSerialNumRelRecordIndex = this.domain.currentGridResults.length - 1;
                this.setRecord( this.domain.currentGridResults[this.domain.currentInternalCustSerialNumRelRecordIndex], this.Scope );
            }
        }
    }

    allowPrev() {
        return (this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentInternalCustSerialNumRelRecordIndex > 0);
    }

    allowNext() {
        return (this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentInternalCustSerialNumRelRecordIndex < (this.domain.currentGridResults.length - 1));
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.dataChanged ) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#internalCustSerialNumRelParentWarningModal' ).modal( 'show' );
                }
                doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }

    isInternalCustSerialNumRelViewOnly() {
        let isViewOnly = false;
        if (this.domain.accessType != 'E' || !this.domain.selectedListRow || this.domain.selectedListRow.businessUnit != this.userData.businessUnit) {
            isViewOnly = true;
        }
        return isViewOnly;
    }

    saveDataToDb () {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            $log.info( "saveDataToDb" );
            if (this.domain.selectedListRow) {
                if (this.domain.selectedListRow.customerNumber) {
                    this.dataService.addMRUEntry('customerNumberMRU', this.domain.selectedListRow.customerNumber);
                }
                this.domain.selectedListRow.commentsText = this.removeHeadAndBodyTagsFromHTML(this.domain.selectedListRow.commentsText);
                let params = {
                    "gSerialAssignRecord": this.domain.selectedListRow,
                    "businessUnit":        this.domain.selectedListRow.businessUnit,
                    "isUpdating":          this.domain.selectedListRow.gserialAssignPk > 0 ? true : false,
                    "isCreating":          false,
                    "isDeleting":          false,
                    "fromScreen":          "INTERNAL_CUST_SN_REL"
                };
                this.dataService.updateInternalCustSerialNumRel( params ).then( data =>{
                    $log.info( "saveDataToDb result: ", data );
                    if ( data.data.message ) {
                        this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                        angular.element( "#internalCustSerialNumRelParentWarningModal" ).modal( "show" );
                    } else {
                        if ( params.isUpdating) {
                            let rowIndex = this.domain.internalCustSerialNumRelGridData.findIndex(row => row.GSerialAssignPk == this.domain.selectedListRow.GSerialAssignPk );
                            if ( rowIndex > -1 ) {
                                this.domain.internalCustSerialNumRelGridData[rowIndex] = data.data.gSerialAssignRecord;
                            }
                            this.domain.currentGridResults[this.domain.currentInternalCustSerialNumRelRecordIndex] = data.data.gSerialAssignRecord;
                        }
                        this.setRecord( data.data.gSerialAssignRecord, this.Scope );
                    }
                });
            }
        });
    }

    cancelEdit () {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.saveDataDisable = true;
            this.domain.createNewDisable = false;
            this.domain.deleteDisable = false;
            this.domain.dataChanged = false;
            this.domain.selectedListRow = angular.copy(this.domain.originalRecord);
            this.domain.selectedListRow.isCustSnAttachmentRevised = "F";
            this.domain.selectedListRow.isCustSnTextRevised = "F";
            this.parentScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
        });
    }

    dataModified() {
        if (!this.isInternalCustSerialNumRelViewOnly() ) {
            this.domain.dataChanged = true;
            this.domain.saveDataDisable = false;
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
        }
    }

    checkIfUnsavedDataAvailable() {
        if (this.domain.dataChanged) {
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
            angular.element( "#internalCustSerialNumRelParentWarningModal" ).modal( "show" );
            return true;
        }
        return false;
    }
}

export default InternalCustSerialNumRelController;
