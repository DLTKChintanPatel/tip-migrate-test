// LINT_TAG 583F02AAD64A6A3C1E0E5AD3B3197B3B12F7599BAADAD8DEBE904B8B7A6E024C
'use strict';
import $log from 'hlog';
import ComponentController from '../../../components.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick, gridGetSelectedRowsDataAll } from '../../../grid/grid.controller';

class TraceElementStatusController extends ComponentController {
    constructor ( name, dataService, traceelementstatusdomain, traceelementstatusservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = traceelementstatusdomain;
        this.Scope = $scope.vm;
        this.parentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.traceelementstatusservice = traceelementstatusservice;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        this.validateUnAuthorizedAccess('SNfrmSnItemStatus214');

        super.activate();

        let self = this;
        $scope.$on('UPDATE_LANG', function ( ) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', ( ) => {
            $log.info("TraceElementStatusController tip:logout");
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

    checkSaveDataFlag () {
        return this.domain.saveDataDisable;
    }

    setRecord(record, scope, doBroadcast = true) {
        this.domain.selectedListRow = record;
        this.domain.originalRecord = angular.copy(this.domain.selectedListRow);
        this.domain.recordCreationInProcess = false;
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
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentTraceElementStatusRecordIndex > 0 ) {
                this.domain.currentTraceElementStatusRecordIndex--;
                this.setRecord( this.domain.currentGridResults[this.domain.currentTraceElementStatusRecordIndex], this.Scope );
            }
        }
    }

    nextRecord () {
        $log.info( 'nextRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentTraceElementStatusRecordIndex < this.domain.currentGridResults.length - 1 ) {
                this.domain.currentTraceElementStatusRecordIndex++;
                this.setRecord( this.domain.currentGridResults[this.domain.currentTraceElementStatusRecordIndex], this.Scope );
            }
        }
    }

    firstRecord () {
        $log.info( 'firstRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentTraceElementStatusRecordIndex = 0;
                this.setRecord( this.domain.currentGridResults[this.domain.currentTraceElementStatusRecordIndex], this.Scope );
            }
        }
    }

    lastRecord () {
        $log.info( 'lastRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentTraceElementStatusRecordIndex = this.domain.currentGridResults.length - 1;
                this.setRecord( this.domain.currentGridResults[this.domain.currentTraceElementStatusRecordIndex], this.Scope );
            }
        }
    }

    deleteWarning() {
        this.warningYesNoMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element( "#traceElementStatusYesNoParentWarningModal" ).modal( "show" );
        this.softWarningMessageClickYes = this.deleteRecord;
    }

    deleteRecord() {
        this.saveDataToDb(true);
    }

    allowPrev() {
        return this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentTraceElementStatusRecordIndex > 0;
    }

    allowNext() {
        return this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentTraceElementStatusRecordIndex < (this.domain.currentGridResults.length - 1);
    }

    isTraceElementStatusViewOnly() {
        let isViewOnly = false;
        if (this.domain.accessType != 'E' || !this.domain.selectedListRow || this.domain.selectedListRow.businessUnit != this.userData.businessUnit) {
            isViewOnly = true;
        }
        return isViewOnly;
    }

    saveDataToDb (isDeleting) {
        $log.info( "saveDataToDb" );
        if (this.domain.selectedListRow) {
            this.domain.selectedListRow.opdatetime = this.dateToFrmtDate(this.domain.selectedListRow.opdatetime);
            if (this.domain.selectedListRow.workOrder && (!isDeleting || this.domain.selectedListRow.snTransCurrPk == 0)) {
                this.dataService.addMRUEntry('workOrderMRU', this.domain.selectedListRow.workOrder);
            }
            if (this.domain.selectedListRow.partNumber && (!isDeleting || this.domain.selectedListRow.snTransCurrPk == 0)) {
                this.dataService.addMRUEntry('partNumberMRU', this.domain.selectedListRow.partNumber);
            }
            if (this.domain.selectedListRow.workCenter && (!isDeleting || this.domain.selectedListRow.snTransCurrPk == 0)) {
                this.dataService.addMRUEntry('workCenterMRU', this.domain.selectedListRow.workCenter);
            }
            let params = {
                "snTransCurr":  this.domain.selectedListRow,
                "businessUnit": this.domain.selectedListRow.businessUnit,
                "isUpdating":   !isDeleting && this.domain.selectedListRow.snTransCurrPk > 0 ? true : false,
                "isDeleting":   isDeleting ? true : false,
            };
            if (!params.isUpdating && !params.isDeleting && !this.validateData()) {
                return;
            }
            this.dataService.updateDelTraceElementStatus( params ).then( data =>{
                $log.info( "saveDataToDb result: ", data );
                if ( data.data.message ) {
                    this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                    angular.element( "#traceElementStatusParentWarningModal" ).modal( "show" );
                } else {
                    if ( params.isUpdating) {
                        let rowIndex = this.domain.traceElementStatusGridData.findIndex( row => row.snTransCurrPk == this.domain.selectedListRow.snTransCurrPk );
                        if ( rowIndex > -1 ) {
                            this.domain.traceElementStatusGridData[rowIndex] = data.data.snTransCurr;
                        }
                        this.domain.currentGridResults[this.domain.currentTraceElementStatusRecordIndex] = data.data.snTransCurr;
                    } else if (params.isDeleting) {
                        if ( this.domain.traceElementStatusGridData && this.domain.traceElementStatusGridData.length > 0 ) {
                            let rowIndex = this.domain.traceElementStatusGridData.findIndex( row => row.snTransCurrPk == this.domain.selectedListRow.snTransCurrPk );
                            if ( rowIndex > -1 ) {
                                this.domain.traceElementStatusGridData.splice( rowIndex, 1 );
                            }
                        }
                        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 0 ) {
                            this.domain.currentGridResults.splice( currentTraceElementStatusRecordIndex, 1 );
                            if (this.domain.currentGridResults.length > 0) {
                                if (rowIndex > 0) {
                                    this.domain.currentTraceElementStatusRecordIndex--;
                                }
                                this.setRecord(this.domain.currentGridResults[this.currentTraceElementStatusRecordIndex], this, false);
                            } else {
                                this.domain.selectedListRow = null;
                                this.domain.originalRecord = null;
                            }
                        }
                        if (!this.domain.traceElementStatusGridData || this.domain.traceElementStatusGridData.length == 0 ) {
                            this.$state.go( 'app.traceelementstatus.traceelementstatusquery' );
                        }
                        this.Scope.$broadcast('DELETE_RECORD');
                        return;
                    }
                    this.setRecord( data.data.snTransCurr, this.Scope );
                }
            });
        }
    }

    validateData() {
        if (!this.domain.selectedListRow.serialnum) {
            this.warningMessage = this.vari[0].PLEASE_SERIALNUM;
            angular.element("#traceElementStatusParentWarningModal").modal("show");
            return false;
        } else if (!this.domain.selectedListRow.partNumber) {
            this.warningMessage = this.vari[0].PLEASE_ENTER_A_PART_NUMBER_BEFORE_CONTINUING;
            angular.element("#traceElementStatusParentWarningModal").modal("show");
            return false;
        }
        return true;
    }

    createNewRecord() {
        this.domain.recordCreationInProcess = true;
        this.domain.saveDataDisable = this.domain.recordCreationInProcess ? false : true;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;

        this.domain.selectedListRow = {};
        this.domain.selectedListRow.snDevHistRptPk = 0;
        this.domain.selectedListRow.isTextRevised = "F";
        this.domain.selectedListRow.snRptType = "";
        this.domain.selectedListRow.snRptTypeOrder = null;
        this.domain.selectedListRow.listNc = "F";
        this.domain.selectedListRow.listLinkedCa = "F";
        this.domain.selectedListRow.listRiSummary = "F";
        this.domain.selectedListRow.listIpSummary = "F";
        this.domain.selectedListRow.listTiSummary = "F";
        this.domain.selectedListRow.useDevHistOnly = "F";
        this.domain.selectedListRow.showDevHistApproval = "F";
        this.domain.selectedListRow.addPageFooter = "F";
        this.domain.selectedListRow.pageFooterMtsn = 0;
        this.domain.selectedListRow.businessUnit = this.userData.businessUnit;

        this.$state.go( "app.traceelementstatus.traceelementstatusformview", {},  { "reload": 'app.traceelementstatus.traceelementstatusformview' } );
        this.domain.dataChanged = true;
    }

    cancelEdit () {
        this.domain.saveDataDisable = true;
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = false;
        this.domain.dataChanged = false;
        this.domain.recordCreationInProcess = false;
        this.domain.selectedListRow = angular.copy(this.domain.originalRecord);
        this.parentScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
    }

    dataModified() {
        if (!this.isTraceElementStatusViewOnly() ) {
            this.domain.dataChanged = true;
            this.domain.saveDataDisable = false;
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
        }
    }

    checkIfUnsavedDataAvailable() {
        if (this.domain.dataChanged) {
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
            angular.element( "#traceElementStatusParentWarningModal" ).modal( "show" );
            return true;
        }
        return false;
    }
}

export default TraceElementStatusController;
