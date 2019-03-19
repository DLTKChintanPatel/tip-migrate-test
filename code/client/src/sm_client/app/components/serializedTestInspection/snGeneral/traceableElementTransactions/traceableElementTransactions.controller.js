// LINT_TAG 9FE49F8964F5E0E08C39C022EE312BD2F33610CD06E3C3C4C8017FCE62118668
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../components.controller';
import { showFirstPane } from '../../../splitter/splitter'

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

        this.activate();

        var self = this;
        $scope.$on( 'OPERATION_CHANGED', function () {
            // self.activate();
        } );
        if ( self.domain.isShopFloorTransaction) {
            showFirstPane("ShopFloorSplitter");
        }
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

    prevRecord() {
        if(this.checkIfUnsavedDataAvailable()){
            if (this.domain.transDataGridResults && this.domain.transDataGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
                this.domain.currentRecordIndex--;
                this.setRecord(this.domain.transDataGridResults[this.domain.currentRecordIndex]);
            }
        }
    }

    nextRecord() {
        if(this.checkIfUnsavedDataAvailable()){
            if (this.domain.transDataGridResults && this.domain.transDataGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.transDataGridResults.length - 1) {
                this.domain.currentRecordIndex++;
                this.setRecord(this.domain.transDataGridResults[this.domain.currentRecordIndex]);
            }
        }
    }

    firstRecord() {
        if(this.checkIfUnsavedDataAvailable()){
            if (this.domain.transDataGridResults && this.domain.transDataGridResults.length > 1) {
                this.domain.currentRecordIndex = 0;
                this.setRecord(this.domain.transDataGridResults[this.domain.currentRecordIndex]);
            }
        }
    }

    lastRecord() {
        if(this.checkIfUnsavedDataAvailable()){
            if (this.domain.transDataGridResults && this.domain.transDataGridResults.length > 1) {
                this.domain.currentRecordIndex = this.domain.transDataGridResults.length - 1;
                this.setRecord(this.domain.transDataGridResults[this.domain.currentRecordIndex]);
            }
        }
    }

    cancelEdit () {
        this.domain.saveDataDisable = true;
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = false;
        this.domain.dataChanged = false;
        this.domain.recordCreationInProcess = false;
        this.domain.selectedGridRow = angular.copy(this.domain.originalRecord);
        this.Scope.$broadcast( 'RECORD_CHANGED' );
    }

    checkSaveDataFlag () {
        return this.domain.saveDataDisable;
    }

    setRecord(record) {
        this.domain.selectedGridRow = record;
        // this.domain.selectedListRow = record;
        this.domain.originalRecord = angular.copy(this.domain.selectedGridRow);
        this.domain.recordCreationInProcess = false;
        this.domain.dataChanged = false;
        this.domain.deleteDisable =  false;
        this.domain.createNewDisable =  false;
        this.domain.saveDataDisable = true;
        this.Scope.$broadcast('RECORD_CHANGED');
    }

    dataModified(){
        if (!this.isSnProcReportTypeViewOnly() ) {
            this.domain.dataChanged = true;
            this.domain.saveDataDisable = false;
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
        }
    }

    isTraceElemTransactionsViewOnly(){
        let isViewOnly = false;
        if(this.domain.accessType != 'E' || !this.domain.selectedGridRow || this.domain.selectedGridRow.businessUnit != this.userData.businessUnit){
            isViewOnly = true;
        }
        return isViewOnly;
    }

    deleteWarning(){
        this.warningYesNoMessage = this.vari[0].ARE_YOU_SURE_YOU_WANT_TO_DELETE_THIS_RECORD;
        angular.element( "#warningMessYesNoTraceElemTransParent" ).modal( "show" );
        this.softWarningMessageClickYes = this.deleteRecord
    }

    deleteRecord(){
        this.saveDataToDb(true);
    }

    // saveDataToDb (isDeleting) {
    //     $log.info( "saveDataToDb" );
    //     if(this.domain.selectedListRow){
    //         this.domain.selectedListRow.bodyText = this.removeHeadAndBodyTagsFromHTML(this.domain.selectedListRow.bodyText);
    //         let params = {
    //             "snProcRptRec":             this.domain.selectedListRow,
    //             "businessUnit":             this.domain.selectedListRow.businessUnit,
    //             "isCreating":               ( this.domain.selectedListRow.snDevHistRptPk != 0 && this.domain.selectedListRow.snDevHistRptPk > 0 ) ? false : true,
    //             "isUpdating":               !isDeleting && this.domain.selectedListRow.snDevHistRptPk > 0 ? true : false,
    //             "isDeleting" :              isDeleting? true: false,
    //         };
    //         if((params.isCreating || params.isUpdating) && !this.validateData()){
    //             return;
    //         }
    //         this.dataService.saveUpdateDelSnProcRptType( params ).then( data =>{
    //             $log.info( "saveDataToDb result: ", data );
    //             if ( data.data.message ) {
    //                 this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
    //                 angular.element( "#snProcReportTypeParentWarningModal" ).modal( "show" );
    //             } else {
    //                 if ( params.isUpdating && !params.isReactivating) {
    //                     this.domain.currentGridResults[this.domain.currentSnProcReportTypeRecordIndex] = data.data.snProcRptRec;
    //                 } else if(params.isCreating) {
    //                     this.domain.currentGridResults.push( data.data.snProcRptRec );
    //                     this.domain.currentSnProcReportTypeRecordIndex = this.domain.currentGridResults.length - 1;
    //                 } else if(params.isDeleting) {
    //                     if ( this.domain.snProcReportTypeGridData && this.domain.snProcReportTypeGridData.length > 0 ) {
    //                         let rowIndex = this.domain.snProcReportTypeGridData.indexOf( this.domain.selectedListRow );
    //                         if ( rowIndex > -1 ) {
    //                             this.domain.snProcReportTypeGridData.splice( rowIndex, 1 );
    //                         }
    //                     }
    //                     if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 0 ) {
    //                         let rowIndex = this.domain.currentGridResults.indexOf( this.domain.selectedListRow );
    //                         if ( rowIndex > -1 ) {
    //                             this.domain.currentGridResults.splice( rowIndex, 1 );
    //                         }
    //                     }
    //                     this.domain.selectedListRow = null;
    //                     this.domain.originalRecord = null;
    //                     this.$state.go( "app.snprocreporttype.snprocreporttypelist", {},  { "reload": 'app.snprocreporttype.snprocreporttypelist' } );
    //                     return;
    //                 }
                    
    //                 this.setRecord( data.data.snProcRptRec, this.Scope );
    //             }
    //         });
    //     }
    // }

    // createNewRecord(){
    //     this.domain.recordCreationInProcess = true;
    //     this.domain.saveDataDisable = this.domain.recordCreationInProcess ? false : true;
    //     this.domain.createNewDisable = true
    //     this.domain.deleteDisable = true

    //     this.domain.selectedListRow = {};
    //     this.domain.selectedListRow.snDevHistRptPk = 0;
    //     this.domain.selectedListRow.isTextRevised = "F";
    //     this.domain.selectedListRow.snRptType = "";
    //     this.domain.selectedListRow.snRptTypeOrder = null;
    //     this.domain.selectedListRow.listNc = "F";
    //     this.domain.selectedListRow.listLinkedCa = "F";
    //     this.domain.selectedListRow.listRiSummary = "F";
    //     this.domain.selectedListRow.listIpSummary = "F";
    //     this.domain.selectedListRow.listTiSummary = "F";
    //     this.domain.selectedListRow.useDevHistOnly = "F";
    //     this.domain.selectedListRow.showDevHistApproval = "F";
    //     this.domain.selectedListRow.addPageFooter = "F";
    //     this.domain.selectedListRow.pageFooterMtsn = 0;
    //     this.domain.selectedListRow.businessUnit = this.userData.businessUnit;


    //     this.$state.go( "app.snprocreporttype.snprocreporttypegeneral", {},  { "reload": 'app.snprocreporttype.snprocreporttypegeneral' } );
    // }

    checkIfUnsavedDataAvailable(){
        if(this.domain.dataChanged){
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
            angular.element( "#warningMessTraceElemTransParent" ).modal( "show" );
            return true
        }
        return false;
    }


    isFromSFE(){
        let fromSFE = false;
        if(this.$state.current.name.includes("sfetransactions")){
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
