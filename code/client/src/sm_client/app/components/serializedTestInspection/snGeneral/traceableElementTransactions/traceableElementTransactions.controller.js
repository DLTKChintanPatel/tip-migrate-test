// LINT_TAG F82564762F7253A8360C9A2FF0775C7DCCBFCAFFF9FB0A5181EF3D529E2B4DA8
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../components.controller';
import { showFirstPane } from '../../../splitter/splitter';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../attachmentBar/attachmentBar';

class TraceableElementTransactionsController extends ComponentController {
    constructor(name, dataService, traceableelementtransactionsdomain, traceableelementtransactionsservice, $state, $stateParams, $q, $scope, $timeout, $compile, shopfloorexecutiondomain) {
        super(name, dataService, $state, $q, $scope);
        this.domain = traceableelementtransactionsdomain;
        this.sfeDomain = shopfloorexecutiondomain;
        this.traceableElementTransactionsService = traceableelementtransactionsservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();
        this.$compile = $compile;
        this.domain.isShopFloorTransaction = ( $state.current.name.includes( 'shopfloorexecution' ) );
        this.domain.tab = 'TR';
        this.domain.allAttachmentBarSettings = [];

        this.activate();
        this.getSnSetUp();
        this.getNcPwadmin();
        this.validateUnAuthorizedAccess('SNfrmSnTransHist214');
        var self = this;
        $scope.$on( 'OPERATION_CHANGED', function () {
            // self.activate();
        } );
        if ( self.domain.isShopFloorTransaction) {
            showFirstPane("ShopFloorSplitter");
        }
        super.activate();
    }

    // activate () {
    //     this.defaultUiFields();
    //     this.updateViews();
    // }

    // defaultUiFields () {
    //     this.standardView = [
    //         {
    //             "id":             1,
    //             "elementType":    "input",
    //             "displayLabelID": "SERIAL_NUMBER",
    //             "isVisible":      true,
    //             "isReadOnly":     true,
    //             "dataSourceName": "domain.selectedGridRow",
    //             "bindValue":      "serialnum",
    //         },
    //         {
    //             "id":             2,
    //             "elementType":    "input",
    //             "displayLabelID": "LOT_CODE",
    //             "isVisible":      true,
    //             "isReadOnly":     true,
    //             "dataSourceName": "domain.selectedGridRow",
    //             "bindValue":      "lotCode",
    //         },
    //         {
    //             "id":             3,
    //             "elementType":    "input",
    //             "displayLabelID": "DATE_CODE",
    //             "isVisible":      true,
    //             "isReadOnly":     true,
    //             "dataSourceName": "domain.selectedGridRow",
    //             "bindValue":      "dateCode",
    //         },
    //         {
    //             "id":             4,
    //             "elementType":    "input",
    //             "displayLabelID": "HEAT_CODE",
    //             "isVisible":      true,
    //             "isReadOnly":     true,
    //             "dataSourceName": "domain.selectedGridRow",
    //             "bindValue":      "heatCode",
    //         },
    //         {
    //             "id":             5,
    //             "elementType":    "input",
    //             "displayLabelID": "TRACE_CODE",
    //             "isVisible":      true,
    //             "isReadOnly":     true,
    //             "dataSourceName": "domain.selectedGridRow",
    //             "bindValue":      "traceCode",
    //         },

    //     ];
    // }

    // updateViews () {
    //     $log.info( 'updateViews' );
    //     this.assingViewDataSources( this.standardView );
    // }

    assingViewDataSources ( standardView ) {
        this.assignUILayoutDataSources( standardView );
    }

    getSnSetUp () {
        this.dataService.getSnSetup().then( data =>{
            if ( data.data.message ) {
                this.warningMessage = data.data.message;
                angular.element( "#warningMessTraceElemTransParent" ).modal( 'show' );
            } else {
                this.domain.snSetupObj = data.data.snSetup;
            }
        } );
    }

    getNcPwadmin() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getNcPwAdmin(params).then(data => {
            $log.info('get pwadmin: ', data);
            if (data.data.message) {
                let warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.ncPwAdmin = data.data.ncPwAdmin;
            }
        });
    }

    prevRecord() {
        if (!this.checkIfUnsavedDataAvailable()) {
            if (this.domain.transDataGridResults && this.domain.transDataGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
                this.domain.currentRecordIndex--;
                this.setRecord(this.domain.transDataGridResults[this.domain.currentRecordIndex]);
            }
        }
    }

    nextRecord() {
        if (!this.checkIfUnsavedDataAvailable()) {
            if (this.domain.transDataGridResults && this.domain.transDataGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.transDataGridResults.length - 1) {
                this.domain.currentRecordIndex++;
                this.setRecord(this.domain.transDataGridResults[this.domain.currentRecordIndex]);
            }
        }
    }

    firstRecord() {
        if (!this.checkIfUnsavedDataAvailable()) {
            if (this.domain.transDataGridResults && this.domain.transDataGridResults.length > 1) {
                this.domain.currentRecordIndex = 0;
                this.setRecord(this.domain.transDataGridResults[this.domain.currentRecordIndex]);
            }
        }
    }

    lastRecord() {
        if (!this.checkIfUnsavedDataAvailable()) {
            if (this.domain.transDataGridResults && this.domain.transDataGridResults.length > 1) {
                this.domain.currentRecordIndex = this.domain.transDataGridResults.length - 1;
                this.setRecord(this.domain.transDataGridResults[this.domain.currentRecordIndex]);
            }
        }
    }

    cancelEdit () {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.saveDataDisable = true;
            this.domain.createNewDisable = false;
            this.domain.deleteDisable = false;
            this.domain.dataChanged = false;
            this.domain.newRecord = false;
            // this.domain.recordCreationInProcess = false;
            this.domain.selectedGridRow = angular.copy(this.domain.originalRecord);
            this.Scope.$broadcast( 'RECORD_CHANGED' );
        });
    }

    checkSaveDataFlag () {
        return this.domain.saveDataDisable;
    }

    setRecord(record) {
        this.domain.selectedGridRow = record;
        this.domain.originalRecord = angular.copy(this.domain.selectedGridRow);
        // this.domain.recordCreationInProcess = false;
        this.domain.dataChanged = false;
        this.domain.deleteDisable =  false;
        this.domain.createNewDisable =  false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
        this.Scope.$broadcast('RECORD_CHANGED');
    }

    dataModified() {
        if (!this.isTraceElemTransactionsViewOnly() ) {
            this.domain.dataChanged = true;
            this.domain.saveDataDisable = false;
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
        }
    }

    isTraceElemTransactionsViewOnly() {
        let isViewOnly = false;
        if ((this.domain.accessType != null && this.domain.accessType != 'E') || !this.domain.selectedGridRow || this.domain.selectedGridRow.rstatus != 'A'
            || this.domain.selectedGridRow.businessUnit != this.userData.businessUnit || !this.sfeDomain.userHasSkill) {
            isViewOnly = true;
        }
        return isViewOnly;
    }

    deleteWarning() {
        this.warningYesNoMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element( "#warningMessYesNoTraceElemTransParent" ).modal( "show" );
        this.softWarningMessageClickYes = this.deleteRecord;
    }

    deleteRecord() {
        this.saveDataToDb(true, false);
    }

    createNewRecord() {
        this.domain.recordCreationInProcess = true;
        this.domain.saveDataDisable = this.domain.recordCreationInProcess ? false : true;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
        this.domain.newRecord = true;

        this.domain.selectedGridRow = {};
        this.domain.selectedGridRow.rstatus = "A";
        this.domain.selectedGridRow.businessUnit = this.userData.businessUnit;
        this.domain.selectedGridRow.gserialAssignPk = 0;
        this.domain.selectedGridRow.isTextRevised = "F";
        this.domain.selectedGridRow.revision = 1;
        this.domain.selectedGridRow.whoModified = this.userData.loginId;
        this.domain.selectedGridRow.dateModifiedString = null;
        this.domain.selectedGridRow.serialnum = "";
        this.domain.selectedGridRow.snsn = "";
        this.domain.selectedGridRow.dateCodeQuantity = "";
        this.domain.selectedGridRow.operator = this.userData.loginId;
        this.domain.selectedGridRow.dateCode = "";
        this.domain.selectedGridRow.heatCode = "";
        this.domain.selectedGridRow.queTimeHrs = "";
        this.domain.selectedGridRow.lotCode = "";
        this.domain.selectedGridRow.traceCode = "";
        this.domain.selectedGridRow.partRev = "";
        this.domain.selectedGridRow.partNumber = "";
        this.domain.selectedGridRow.inspectPartRevision = "";
        this.domain.selectedGridRow.workOrder = "";
        this.domain.selectedGridRow.operation = "";
        this.domain.selectedGridRow.opcodeRevision = 1;
        this.domain.selectedGridRow.prevWorkOrder = "";
        this.domain.selectedGridRow.opdatetime = "";
        this.domain.selectedGridRow.stepOrder = "";
        this.domain.selectedGridRow.stepOrderSub = "";
        this.domain.selectedGridRow.workShift = "";
        this.domain.selectedGridRow.workCenter = "";
        this.domain.selectedGridRow.opControlInspection = "F";
        this.domain.selectedGridRow.opControlManufacturing = "F";
        this.domain.selectedGridRow.opControlOsp = "F";
        this.domain.selectedGridRow.factoryCode = "";
        this.domain.selectedGridRow.nextOperation = "";
        this.domain.selectedGridRow.locateCode = "";
        this.domain.selectedGridRow.nextOperationStepOrder = null;
        this.domain.selectedGridRow.nextOperationStepOrderSub = null;
        this.domain.selectedGridRow.lineQty = "";
        this.domain.selectedGridRow.ncLetter = "";
        this.domain.selectedGridRow.accepted = "F";
        this.domain.selectedGridRow.ncnumber = "";
        this.domain.selectedGridRow.batchNumber = "";
        this.domain.selectedGridRow.retestInsp = "F";
        this.domain.selectedGridRow.defectnum = "";
        this.domain.selectedGridRow.defectQty = null;
        this.domain.selectedGridRow.component = "";
        this.domain.selectedGridRow.compvend = "";
        this.domain.selectedGridRow.siteCode = "";
        this.domain.selectedGridRow.designate = "";
        this.domain.selectedGridRow.operresp = "";
        this.domain.selectedGridRow.genNcNumber = "";
        this.domain.selectedGridRow.transHistMtsn = 0;
        this.domain.selectedGridRow.attachmentGrp = 0;
        this.domain.selectedGridRow.uidConfirmed = "F";
        this.domain.selectedGridRow.whoUidConfirmed = "";
        this.domain.selectedGridRow.dateUidConfirmed = null;
        this.domain.selectedGridRow.storedUid = "";
        this.domain.selectedGridRow.concatenatedUid = "";
        this.domain.selectedGridRow.overrideBy = "";
        this.domain.selectedGridRow.overrideMtsn = 0;
        this.domain.selectedGridRow.isCommentRevised = "F";
        this.domain.selectedGridRow.isAttachmentRevised = "F";
        this.domain.selectedGridRow.fromHost = "F";
        this.domain.selectedGridRow.reworkStep = "F";
        // this.domain.selectedGridRow.isCustSnTextRevised = "F";
        this.$state.go( "app.traceableelementtransactions.traceableelementtransactionsformview", {},  { "reload": 'app.traceableelementtransactions.traceableelementtransactionsformview' } );
        this.domain.dataChanged = true;
    }

    saveDataToDb (isDeleting, isReactivating) {
        $log.info( "saveDataToDb" );
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            if (this.domain.selectedGridRow) {
                this.domain.selectedGridRow.opdatetime = this.dateToFrmtDate(this.domain.selectedGridRow.opdatetime);
                this.domain.selectedGridRow.commentText = this.removeHeadAndBodyTagsFromHTML(this.domain.selectedGridRow.commentText);
                if (this.domain.selectedGridRow.workOrder && (!isDeleting || this.domain.selectedGridRow.snTransHistPk == 0)) {
                    this.dataService.addMRUEntry('workOrderMRU', this.domain.selectedGridRow.workOrder);
                }
                if (this.domain.selectedGridRow.partNumber && (!isDeleting || this.domain.selectedGridRow.snTransHistPk == 0)) {
                    this.dataService.addMRUEntry('partNumberMRU', this.domain.selectedGridRow.partNumber);
                }
                if (this.domain.selectedGridRow.prevWorkOrder && (!isDeleting || this.domain.selectedGridRow.snTransHistPk == 0)) {
                    this.dataService.addMRUEntry('workOrderMRU', this.domain.selectedGridRow.prevWorkOrder);
                }
                if (this.domain.selectedGridRow.workCenter && (!isDeleting || this.domain.selectedGridRow.snTransHistPk == 0)) {
                    this.dataService.addMRUEntry('workCenterMRU', this.domain.selectedGridRow.workCenter);
                }
                if (this.domain.selectedGridRow.component && (!isDeleting || this.domain.selectedGridRow.snTransHistPk == 0)) {
                    this.dataService.addMRUEntry('partNumberMRU', this.domain.selectedGridRow.component);
                }
                if (this.domain.selectedGridRow.compvend && (!isDeleting || this.domain.selectedGridRow.snTransHistPk == 0)) {
                    this.dataService.addMRUEntry('supplierMRU', this.domain.selectedGridRow.compvend);
                }
                let params = {
                    "snTransHistRecord": this.domain.selectedGridRow,
                    "businessUnit":      this.domain.selectedGridRow.businessUnit,
                    "isReactivating":    isReactivating ? true : false,
                    "isUpdating":        !isDeleting && this.domain.selectedGridRow.snTransHistPk > 0 ? true : false,
                    "isCreating":        ( this.domain.selectedGridRow.snTransHistPk != 0 && this.domain.selectedGridRow.snTransHistPk > 0 ) ? false : true,
                    "isDeleting":        isDeleting ? true : false,
                };
                // if((params.isUpdating) && !this.validateData()){
                //     return;
                // }
                this.dataService.updateDelTraceElemTransactions( params ).then( data =>{
                    $log.info( "saveDataToDb result: ", data );
                    if ( data.data.message ) {
                        if (data.data.message != "NO_CHANGES_MADE") {
                            this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                            angular.element( "#warningMessTraceElemTransParent" ).modal( "show" );
                        }
                    } else {
                        if (params.isCreating) {
                            this.domain.traceElementTransactionsListFromDb.push(data.data.snTransHistRecord);
                            this.domain.transDataGridResults.push(data.data.snTransHistRecord);
                            this.domain.currentRecordIndex = this.domain.transDataGridResults.length - 1;
                        } else if ( params.isUpdating && !params.isReactivating) {
                            let rowIndex = this.domain.traceElementTransactionsListFromDb.findIndex(row => row.snTransHistPk == this.domain.selectedGridRow.snTransHistPk);
                            if ( rowIndex > -1 ) {
                                this.domain.traceElementTransactionsListFromDb[rowIndex] = data.data.snTransHistRecord;
                            }
                            this.domain.transDataGridResults[this.domain.currentRecordIndex] = data.data.snTransHistRecord;
                        } else if (params.isDeleting || params.isReactivating) {
                            if ( this.domain.traceElementTransactionsListFromDb && this.domain.traceElementTransactionsListFromDb.length > 0 ) {
                                let rowIndex = this.domain.traceElementTransactionsListFromDb.findIndex(row => row.snTransHistPk == this.domain.selectedGridRow.snTransHistPk);
                                if ( rowIndex > -1 ) {
                                    this.domain.traceElementTransactionsListFromDb.splice( rowIndex, 1 );
                                }
                                this.domain.selectedGridRow = null;
                                this.domain.originalRecord = null;
                                this.$state.go( "app.traceableelementtransactions.traceableelementtransactionslist", {},  { "reload": 'app.traceableelementtransactions.traceableelementtransactionslist' } );
                                return;
                            }
                            if ( this.domain.transDataGridResults && this.domain.transDataGridResults.length > 0 ) {
                                this.domain.transDataGridResults.splice( this.currentRecordIndex, 1 );
                                if (this.domain.transDataGridResults.length > 0) {
                                    if (this.currentRecordIndex > 0) {
                                        this.domain.currentRecordIndex--;
                                    }
                                    this.domain.selectedGridRow = this.domain.transDataGridResults[this.currentRecordIndex];
                                    this.domain.originalRecord = angular.copy(this.domain.selectedGridRow);
                                } else {
                                    this.domain.selectedGridRow = null;
                                    this.domain.originalRecord = null;
                                }
                            }
                            if (!this.domain.traceElementTransactionsListFromDb || this.domain.traceElementTransactionsListFromDb.length == 0 ) {
                                this.$state.go( 'app.traceableelementtransactions.traceableelementtransactionsquery' );
                            }
                            this.Scope.$broadcast('DELETE_RECORD');
                            return;
                        }
                        this.setRecord( data.data.snTransHistRecord);
                    }
                });
            }
        });
    }

    checkIfUnsavedDataAvailable() {
        if (this.domain.dataChanged) {
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
            angular.element( "#warningMessTraceElemTransParent" ).modal( "show" );
            return true;
        }
        return false;
    }

    isFromSFE() {
        let fromSFE = false;
        if (this.$state.current.name.includes("sfetransactions")) {
            fromSFE = true;
        }
        return fromSFE;
    }

    allowPrev () {
        return ( this.domain.transDataGridResults && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.transDataGridResults && this.domain.currentRecordIndex < ( this.domain.transDataGridResults.length - 1 ) ) ? true : false;
    }
}
export default TraceableElementTransactionsController;
