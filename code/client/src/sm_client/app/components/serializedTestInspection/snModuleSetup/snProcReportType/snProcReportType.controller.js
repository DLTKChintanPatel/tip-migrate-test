// LINT_TAG EE56A964D94CA35AE5760345A0557C147F28279DD89E2D164A7E085D971E00EF
'use strict';
import $log from 'hlog';
import ComponentController from '../../../components.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick, gridGetSelectedRowsDataAll } from '../../../grid/grid.controller';

class SnProcReportTypeController extends ComponentController {
    constructor ( name, dataService, snprocreporttypedomain, snprocreporttypeservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = snprocreporttypedomain;
        this.Scope = $scope.vm;
        this.$state = $state;
        this.parentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.snprocreporttypeservice = snprocreporttypeservice;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }
        super.activate();

        // this.snProcReportTypeListGridContainer = this.enums.TM_SKILL_LEVEL_HISTORY_LIST_GRID_CONTAINER;
        // this.snProcReportTypeListGenericName = this.enums.TM_SKILL_LEVEL_HISTORY_LIST_GENERIC_NAME;
        // this.snProcReportTypeList = [];

        let self = this;
        $scope.$on('UPDATE_LANG', function ( ) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', ( ) => {
            $log.info("SnProcReportTypeController tip:logout");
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

    setRecord (record, scope, doBroadcast = true) {
        // this.domain.modifiedCritRecord = null;
        this.domain.selectedListRow = record;
        this.domain.originalRecord = angular.copy(this.domain.selectedListRow);
        this.domain.recordCreationInProcess = false;
        this.domain.dataChanged = false;
        this.domain.deleteDisable =  false;
        this.domain.createNewDisable =  false;
        this.domain.saveDataDisable = true;
        // this.domain.headerDisable = false;
        if (doBroadcast) {
            this.parentScope.$broadcast('RECORD_CHANGED_OR_SAVED_OR_CANCELED');
        }
    }

    // Navigation
    prevRecord () {
        $log.info( 'prevRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentSnProcReportTypeRecordIndex > 0 ) {
                this.domain.currentSnProcReportTypeRecordIndex--;
                this.setRecord( this.domain.currentGridResults[this.domain.currentSnProcReportTypeRecordIndex], this.Scope );
            }
        }
    }

    nextRecord () {
        $log.info( 'nextRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentSnProcReportTypeRecordIndex < this.domain.currentGridResults.length - 1 ) {
                this.domain.currentSnProcReportTypeRecordIndex++;
                this.setRecord( this.domain.currentGridResults[this.domain.currentSnProcReportTypeRecordIndex], this.Scope );
            }
        }
    }

    firstRecord () {
        $log.info( 'firstRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentSnProcReportTypeRecordIndex = 0;
                this.setRecord( this.domain.currentGridResults[this.domain.currentSnProcReportTypeRecordIndex], this.Scope );
            }
        }
    }

    lastRecord () {
        $log.info( 'lastRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentSnProcReportTypeRecordIndex = this.domain.currentGridResults.length - 1;
                this.setRecord( this.domain.currentGridResults[this.domain.currentSnProcReportTypeRecordIndex], this.Scope );
            }
        }
    }

    deleteWarning() {
        this.warningYesNoMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element( "#snProcReportTypeYesNoParentWarningModal" ).modal( "show" );
        this.softWarningMessageClickYes = this.deleteRecord;
    }

    deleteRecord() {
        this.saveDataToDb(true);
    }

    allowPrev() {
        return this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentSnProcReportTypeRecordIndex > 0;
    }

    allowNext() {
        return this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentSnProcReportTypeRecordIndex < (this.domain.currentGridResults.length - 1);
    }

    isSnProcReportTypeViewOnly() {
        let isViewOnly = false;
        if (this.domain.accessType != 'E' || !this.domain.selectedListRow || this.domain.selectedListRow.businessUnit != this.userData.businessUnit) {
            isViewOnly = true;
        }
        return isViewOnly;
    }

    saveDataToDb (isDeleting) {
        $log.info( "saveDataToDb" );
        if (this.domain.selectedListRow) {
            this.domain.selectedListRow.bodyText = this.removeHeadAndBodyTagsFromHTML(this.domain.selectedListRow.bodyText);
            let params = {
                "snProcRptRec": this.domain.selectedListRow,
                "businessUnit": this.domain.selectedListRow.businessUnit,
                "isCreating":   ( this.domain.selectedListRow.snDevHistRptPk != 0 && this.domain.selectedListRow.snDevHistRptPk > 0 ) ? false : true,
                "isUpdating":   !isDeleting && this.domain.selectedListRow.snDevHistRptPk > 0 ? true : false,
                "isDeleting":   isDeleting ? true : false,
            };
            if ((params.isCreating || params.isUpdating) && !this.validateData()) {
                return;
            }
            this.dataService.saveUpdateDelSnProcRptType( params ).then( data =>{
                $log.info( "saveDataToDb result: ", data );
                if ( data.data.message ) {
                    this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                    angular.element( "#snProcReportTypeParentWarningModal" ).modal( "show" );
                } else {
                    if ( params.isUpdating ) {
                        let rowIndex = this.domain.snProcReportTypeGridData.indexOf( this.domain.selectedListRow );
                        if ( rowIndex > -1 ) {
                            this.domain.snProcReportTypeGridData[rowIndex] = data.data.snProcRptRec;
                        }
                        this.domain.currentGridResults[this.domain.currentSnProcReportTypeRecordIndex] = data.data.snProcRptRec;
                    } else if (params.isCreating) {
                        this.domain.snProcReportTypeGridData.push( data.data.snProcRptRec );
                        this.domain.currentGridResults.push( data.data.snProcRptRec );
                        this.domain.currentSnProcReportTypeRecordIndex = this.domain.currentGridResults.length - 1;
                    } else if (params.isDeleting) {
                        if ( this.domain.snProcReportTypeGridData && this.domain.snProcReportTypeGridData.length > 0 ) {
                            let rowIndex = this.domain.snProcReportTypeGridData.indexOf( this.domain.selectedListRow );
                            if ( rowIndex > -1 ) {
                                this.domain.snProcReportTypeGridData.splice( rowIndex, 1 );
                            }
                        }
                        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 0 ) {
                            let rowIndex = this.domain.currentGridResults.indexOf( this.domain.selectedListRow );
                            if ( rowIndex > -1 ) {
                                this.domain.currentGridResults.splice( rowIndex, 1 );
                            }
                            if (this.domain.currentGridResults.length > 0) {
                                if (rowIndex > 0) {
                                    this.domain.currentSnProcReportTypeRecordIndex--;
                                }
                                this.setRecord(this.domain.currentGridResults[this.currentSnProcReportTypeRecordIndex], this.Scope, isDeleting);
                            } else {
                                this.domain.selectedListRow = null;
                                this.domain.originalRecord = null;
                            }
                        }
                        this.$state.go( "app.snprocreporttype.snprocreporttypelist", {},  { "reload": 'app.snprocreporttype.snprocreporttypelist' } );
                        return;
                    }

                    this.setRecord( data.data.snProcRptRec, this.Scope );
                }
            });
        }
    }

    createNewRecord() {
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

        if (!this.$state.current.name.includes("app.snprocreporttype.snprocreporttypegeneral"))
            this.$state.go( "app.snprocreporttype.snprocreporttypegeneral", {},  { "reload": 'app.snprocreporttype.snprocreporttypegeneral' } );

        this.domain.recordCreationInProcess = true;
        this.domain.saveDataDisable = this.domain.recordCreationInProcess ? false : true;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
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

    validateData() {
        let isValid = true;
        this.warningMessage = "";
        if (!this.domain.selectedListRow.snRptType) {
            this.warningMessage = this.vari[0].PLEASE_ENTER_SN_REPORT_SETUP_TYPE;
        } else if (!this.domain.selectedListRow.snRptTypeOrder) {
            this.warningMessage = this.vari[0].PLEASE_ENTER_A_DISAPLAY_ORDER;
        }

        if (this.warningMessage) {
            isValid = false;
            angular.element( "#snProcReportTypeParentWarningModal" ).modal( "show" );
        }
        return isValid;
    }

    dataModified() {
        if (!this.isSnProcReportTypeViewOnly() ) {
            this.domain.dataChanged = true;
            this.domain.saveDataDisable = false;
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
        }
    }

    checkIfUnsavedDataAvailable() {
        if (this.domain.dataChanged) {
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
            angular.element( "#snProcReportTypeParentWarningModal" ).modal( "show" );
            return true;
        }
        return false;
    }
}

export default SnProcReportTypeController;
