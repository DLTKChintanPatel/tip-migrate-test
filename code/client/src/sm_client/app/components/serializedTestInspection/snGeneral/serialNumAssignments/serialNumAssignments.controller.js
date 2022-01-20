// LINT_TAG 8C8FD89D88792A327DF2EFB4FB9961CD8C8AABB702176AD17AA7D7643106F8FB
'use strict';
import $log from 'hlog';
import ComponentController from '../../../components.controller';
import GridController from '../../../grid/grid.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openWorkOrderFindForm } from '../../../common/workOrderFindForm/workOrderFindForm.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick, gridGetSelectedRowsDataAll } from '../../../grid/grid.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../attachmentBar/attachmentBar';

class SerialNumAssignmentsController extends ComponentController {
    constructor ( name, dataService, serialnumassignmentsdomain, serialnumassignmentsservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = serialnumassignmentsdomain;
        this.Scope = $scope.vm;
        this.parentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.serialnumassignmentsservice = serialnumassignmentsservice;
        this.valueChanged = false;
        this.vari = this.dataService.returnLanguage();
        this.domain.allAttachmentBarSettings = [];

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }
        this.validateUnAuthorizedAccess('SNfrmGSerialAssign214');
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        let self = this;
        $scope.$on('UPDATE_LANG', function ( ) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', ( ) => {
            $log.info("SerialNumAssignmentsController tip:logout");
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
                        angular.element( "#serialNumAssignmentsParentWarningModal" ).modal( "show" );
                    } else {
                        this.domain.snPwadmin = data.data.snPwadmin;
                    }
                } );
        }
    }

    checkSaveDataFlag () {
        return this.domain.saveDataDisable;
    }

    setRecord ( record, scope, doBroadcast = true ) {
        this.domain.selectedListRow = record;
        this.domain.originalRecord = angular.copy(this.domain.selectedListRow);
        this.domain.dataChanged = false;
        this.domain.deleteDisable =  false;
        this.domain.createNewDisable =  false;
        this.domain.saveDataDisable = true;
        if (doBroadcast) {
            this.parentScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
        }
    }

    // Navigation
    prevRecord () {
        $log.info( 'prevRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentSerialNumAssignmentsRecordIndex > 0 ) {
                this.domain.currentSerialNumAssignmentsRecordIndex--;
                this.setRecord( this.domain.currentGridResults[this.domain.currentSerialNumAssignmentsRecordIndex], this.Scope );
            }
        }
    }

    nextRecord () {
        $log.info( 'nextRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentSerialNumAssignmentsRecordIndex < this.domain.currentGridResults.length - 1 ) {
                this.domain.currentSerialNumAssignmentsRecordIndex++;
                this.setRecord( this.domain.currentGridResults[this.domain.currentSerialNumAssignmentsRecordIndex], this.Scope );
            }
        }
    }

    firstRecord () {
        $log.info( 'firstRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentSerialNumAssignmentsRecordIndex = 0;
                this.setRecord( this.domain.currentGridResults[this.domain.currentSerialNumAssignmentsRecordIndex], this.Scope );
            }
        }
    }

    lastRecord () {
        $log.info( 'lastRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentSerialNumAssignmentsRecordIndex = this.domain.currentGridResults.length - 1;
                this.setRecord( this.domain.currentGridResults[this.domain.currentSerialNumAssignmentsRecordIndex], this.Scope );
            }
        }
    }

    allowPrev() {
        return this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentSerialNumAssignmentsRecordIndex > 0;
    }

    allowNext() {
        return this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentSerialNumAssignmentsRecordIndex < (this.domain.currentGridResults.length - 1);
    }

    isSerialNumAssignmentsViewOnly() {
        let isViewOnly = false;
        if (this.domain.accessType != 'E' || !this.domain.selectedListRow || this.domain.selectedListRow.businessUnit != this.userData.businessUnit) {
            isViewOnly = true;
        }
        return isViewOnly;
    }

    deleteWarning() {
        this.warningYesNoMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element( "#serialNumAssignmentsYesNoParentWarningModal" ).modal( "show" );
        this.softWarningMessageClickYes = this.deleteRecord;
    }

    deleteRecord() {
        this.saveDataToDb(true);
    }

    saveDataToDb (isDeleting, doBroadcast = true) {
        $log.info( "saveDataToDb" );
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            if (this.domain.selectedListRow) {
                this.domain.selectedListRow.commentsText = this.removeHeadAndBodyTagsFromHTML(this.domain.selectedListRow.commentsText);
                if (this.domain.selectedListRow.workOrder && this.domain.selectedListRow.gserialAssignPk == 0) {
                    this.dataService.addMRUEntry('workOrderMRU', this.domain.selectedListRow.workOrder);
                }
                if (this.domain.selectedListRow.partNumber && this.domain.selectedListRow.gserialAssignPk == 0) {
                    this.dataService.addMRUEntry('partNumberMRU', this.domain.selectedListRow.partNumber);
                }
                if (this.domain.selectedListRow.customerNumber) {
                    this.dataService.addMRUEntry('customerNumberMRU', this.domain.selectedListRow.customerNumber);
                }
                let params = {
                    "gSerialAssignRecord": angular.copy(this.domain.selectedListRow),
                    "businessUnit":        this.domain.selectedListRow.businessUnit,
                    "isUpdating":          !isDeleting && this.domain.selectedListRow.gserialAssignPk > 0 ? true : false,
                    "isCreating":          ( this.domain.selectedListRow.gserialAssignPk != 0 && this.domain.selectedListRow.gserialAssignPk > 0 ) ? false : true,
                    "isDeleting":          isDeleting ? true : false,
                    "fromScreen":          "SN_ASSIGNMENTS"
                };
                params.gSerialAssignRecord.opdatetime = this.dateToFrmtDate(params.gSerialAssignRecord.opdatetime);
                this.dataService.updateInternalCustSerialNumRel( params ).then( data =>{
                    $log.info( "saveDataToDb result: ", data );
                    if ( data.data.message ) {
                        this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                        angular.element( "#serialNumAssignmentsParentWarningModal" ).modal( "show" );
                    } else {
                        if ( params.isUpdating) {
                            data.data.gSerialAssignRecord.opdatetime = this.frmtDateToDate(data.data.gSerialAssignRecord.opdatetime);
                            let rowIndex = this.domain.serialNumAssignmentsGridData.findIndex( row => row.GSerialAssignPk == this.domain.selectedListRow.GSerialAssignPk );
                            if ( rowIndex > -1 ) {
                                this.domain.serialNumAssignmentsGridData[rowIndex] = data.data.gSerialAssignRecord;
                            }
                            this.domain.currentGridResults[this.domain.currentSerialNumAssignmentsRecordIndex] = data.data.gSerialAssignRecord;
                        } else if (params.isCreating) {
                            data.data.gSerialAssignRecord.opdatetime = this.frmtDateToDate(data.data.gSerialAssignRecord.opdatetime);
                            this.domain.serialNumAssignmentsGridData.push(data.data.gSerialAssignRecord);
                            if (this.domain.currentGridResults == undefined) {
                                this.domain.currentGridResults = [];
                            }
                            this.domain.currentGridResults.push( data.data.gSerialAssignRecord );
                            this.domain.currentSerialNumAssignmentsRecordIndex = this.domain.currentGridResults.length - 1;
                        } else if (params.isDeleting) {
                            if ( this.domain.serialNumAssignmentsGridData && this.domain.serialNumAssignmentsGridData.length > 0 ) {
                                let rowIndex = this.domain.serialNumAssignmentsGridData.findIndex( row => row.gserialAssignPk == this.domain.selectedListRow.gserialAssignPk );
                                if ( rowIndex > -1 ) {
                                    this.domain.serialNumAssignmentsGridData.splice( rowIndex, 1 );
                                }
                            }
                            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 0 ) {
                                this.domain.currentGridResults.splice( this.domain.currentSerialNumAssignmentsRecordIndex, 1 );
                                if (this.domain.currentGridResults.length > 0) {
                                    if (this.domain.currentSerialNumAssignmentsRecordIndex > 0) {
                                        this.domain.currentSerialNumAssignmentsRecordIndex--;
                                    }
                                    this.setRecord(this.domain.currentGridResults[this.domain.currentSerialNumAssignmentsRecordIndex], this.Scope, false);
                                } else {
                                    this.domain.selectedListRow = null;
                                    this.domain.originalRecord = null;
                                }
                                this.domain.selectedListRow = null;
                                this.domain.originalRecord = null;
                                this.$state.go( "app.serialnumassignments.serialnumassignmentslist", {},  { "reload": 'app.serialnumassignments.serialnumassignmentslist' } );
                                return;
                            }
                            this.parentScope.$broadcast( 'DELETE_RECORD' );
                            if (!this.domain.serialNumAssignmentsGridData || this.domain.serialNumAssignmentsGridData.length == 0 ) {
                                this.$state.go( 'app.serialnumassignments.serialnumassignmentsquery' );
                            }
                            return;
                        }
                        this.setRecord( data.data.gSerialAssignRecord, this.Scope, doBroadcast );
                    }
                });
            }
        });
    }

    createNewRecord() {
        this.domain.recordCreationInProcess = true;
        this.domain.saveDataDisable = this.domain.recordCreationInProcess ? false : true;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;

        this.domain.selectedListRow = {};
        this.domain.selectedListRow.gserialAssignPk = 0;
        this.domain.selectedListRow.isTextRevised = "F";
        this.domain.selectedListRow.serialnum = "";
        this.domain.selectedListRow.partNumber = "";
        this.domain.selectedListRow.workOrder = "";
        this.domain.selectedListRow.operator = "";
        this.domain.selectedListRow.opdatetime = null;
        this.domain.selectedListRow.assignRevision = "";
        this.domain.selectedListRow.lastOperation = "";
        this.domain.selectedListRow.custSerialNumber = "";
        this.domain.selectedListRow.salesOrderNum = "";
        this.domain.selectedListRow.revision = 1;
        this.domain.selectedListRow.whoModified = this.userData.loginId;
        this.domain.selectedListRow.dateModified = null;
        this.domain.selectedListRow.storedUid = "";
        this.domain.selectedListRow.rawUid = "";
        this.domain.selectedListRow.concatenatedUid = "";
        this.domain.selectedListRow.labelPrinted = "F";
        this.domain.selectedListRow.contract = "";
        this.domain.selectedListRow.contractLine = null;
        this.domain.selectedListRow.assetId = "";
        this.domain.selectedListRow.customerNumber = this.userData.restrictCustomer ? this.userData.restrictCustomer : "";
        this.domain.selectedListRow.assetNumber = "";
        this.domain.selectedListRow.locateCode = "";
        this.domain.selectedListRow.custSnMtsn = 0;
        this.domain.selectedListRow.custSnAttachmentGrp = 0;
        this.domain.selectedListRow.isCustSnAttachmentRevised = "F";
        this.domain.selectedListRow.isCustSnTextRevised = "F";
        this.domain.selectedListRow.project = "";
        this.domain.selectedListRow.commentsText = "";
        this.domain.selectedListRow.businessUnit = this.userData.businessUnit;

        this.$state.go( "app.serialnumassignments.serialnumassignmentsformview", {},  { "reload": 'app.serialnumassignments.serialnumassignmentsformview' } );
        this.domain.dataChanged = true;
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
        if (!this.isSerialNumAssignmentsViewOnly() ) {
            this.domain.dataChanged = true;
            this.domain.saveDataDisable = false;
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
        }
    }

    checkIfUnsavedDataAvailable() {
        if (this.domain.dataChanged) {
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
            angular.element( "#serialNumAssignmentsParentWarningModal" ).modal( "show" );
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
            this.newPn = selectedRows[0].partNumber;
            this.valueChanged = true;
        }
    }

    openWorkOrderFindFormModal() {
        angular.element("#WorkOrderFind").modal("show");
        openWorkOrderFindForm(this, null, null);
    }

    selectWorkOrderFind(selectedListRow) {
        angular.element("#WorkOrderFind").modal("hide");
        if (selectedListRow) {
            this.newWo = selectedListRow.workOrder;
            this.valueChanged = true;
        }
    }

    modifyKeyDataPrompt() {
        this.newPn = this.domain.selectedListRow.partNumber;
        this.newSn = this.domain.selectedListRow.serialnum;
        this.newWo = this.domain.selectedListRow.workOrder;
        this.modifyComment = "";
        angular.element("#modifyKeyData").modal("show");
    }

    performModifyKeyData() {
        if (!this.newPn || !this.newSn || !this.newWo) {
            this.warningMessage = this.vari[0].PLEASE_FILL_ALL_THE_FIELDS;
            angular.element("#serialNumAssignmentsParentWarningModal").modal("show");
            return;
        }
        let gSerialAssignRecCopy = angular.copy(this.domain.selectedListRow);
        gSerialAssignRecCopy.opdatetime = this.domain.selectedListRow.opdatetime ? this.dateToFrmtDate(this.domain.selectedListRow.opdatetime) : null;
        if (this.newWo) {
            this.dataService.addMRUEntry('workOrderMRU', this.newWo);
        }
        if (this.newPn) {
            this.dataService.addMRUEntry('partNumberMRU', this.newPn);
        }
        let params = {
            "gSerialAssignRec": gSerialAssignRecCopy,
            "newPn":            this.newPn,
            "newSn":            this.newSn,
            "newWo":            this.newWo,
            "commentsText":     this.modifyComment,
            "businessUnit":     this.domain.selectedListRow.businessUnit
        };
        this.dataService.modifyKeyDataSnAssignment(params).then(data=>{
            if (data.data.message) {
                this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                angular.element("#serialNumAssignmentsParentWarningModal").modal("show");
            } else {
                angular.element("#modifyKeyData").modal("hide");
                let updatedRecord = data.data.gSerialAssignRec;
                this.domain.selectedListRow.revision = updatedRecord.revision;
                this.domain.selectedListRow.whoModified = updatedRecord.whoModified;
                this.domain.selectedListRow.dateModified = updatedRecord.dateModified;
                this.domain.selectedListRow.serialnum = updatedRecord.serialnum;
                this.domain.selectedListRow.partNumber = updatedRecord.partNumber;
                this.domain.selectedListRow.workOrder = updatedRecord.workOrder;
                this.domain.selectedListRow.modelNumber = updatedRecord.modelNumber;
                this.domain.selectedListRow.itemType = updatedRecord.itemType;
                this.setRecord( this.domain.selectedListRow);
                this.valueChanged = false;
            }
        });
    }

    cancelModifyKeyData () {
        this.valueChanged = false;
    }

    recordChanged(field, newValue) {
        this.valueChanged = false;
        switch (field) {
            case "S":
                if (newValue && newValue != this.domain.selectedListRow.serialnum) {
                    this.valueChanged = true;
                }
                break;
            case "P":
                if (newValue && newValue != this.domain.selectedListRow.partNumber) {
                    this.valueChanged = true;
                }
                break;
            case "W":
                if (newValue && newValue != this.domain.selectedListRow.workOrder) {
                    this.valueChanged = true;
                }
                break;
            default:
                break;
        }
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 300;
        editorConfig.readOnly = '!vm.valueChanged';
        editorConfig.bindingOptions = {
            "value":    'vm.modifyComment',
            "readOnly": '!vm.valueChanged',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default SerialNumAssignmentsController;
