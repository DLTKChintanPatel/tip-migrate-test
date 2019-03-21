// LINT_TAG 45F6EBAF1024E107E97BCF50D456F61BF812E66EE92B777A80394C772CB8F181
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
        if(!this.checkIfUnsavedDataAvailable()){
            if (this.domain.transDataGridResults && this.domain.transDataGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
                this.domain.currentRecordIndex--;
                this.setRecord(this.domain.transDataGridResults[this.domain.currentRecordIndex]);
            }
        }
    }

    nextRecord() {
        if(!this.checkIfUnsavedDataAvailable()){
            if (this.domain.transDataGridResults && this.domain.transDataGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.transDataGridResults.length - 1) {
                this.domain.currentRecordIndex++;
                this.setRecord(this.domain.transDataGridResults[this.domain.currentRecordIndex]);
            }
        }
    }

    firstRecord() {
        if(!this.checkIfUnsavedDataAvailable()){
            if (this.domain.transDataGridResults && this.domain.transDataGridResults.length > 1) {
                this.domain.currentRecordIndex = 0;
                this.setRecord(this.domain.transDataGridResults[this.domain.currentRecordIndex]);
            }
        }
    }

    lastRecord() {
        if(!this.checkIfUnsavedDataAvailable()){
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
        // this.domain.recordCreationInProcess = false;
        this.domain.selectedGridRow = angular.copy(this.domain.originalRecord);
        this.Scope.$broadcast( 'RECORD_CHANGED' );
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
        this.domain.saveDataDisable = true;
        this.Scope.$broadcast('RECORD_CHANGED');
    }

    dataModified(){
        if (!this.isTraceElemTransactionsViewOnly() ) {
            this.domain.dataChanged = true;
            this.domain.saveDataDisable = false;
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
        }
    }

    isTraceElemTransactionsViewOnly(){
        let isViewOnly = false;
        if(this.domain.accessType != 'E' || !this.domain.selectedGridRow || this.domain.selectedGridRow.rstatus != 'A' || this.domain.selectedGridRow.businessUnit != this.userData.businessUnit){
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
        this.saveDataToDb(true, false);
    }

    saveDataToDb (isDeleting, isReactivating) {
        $log.info( "saveDataToDb" );
        if(this.domain.selectedGridRow){
            this.domain.selectedGridRow.opdatetime = this.dateToFrmtDate(this.domain.selectedGridRow.opdatetime);
            this.domain.selectedGridRow.commentText = this.removeHeadAndBodyTagsFromHTML(this.domain.selectedGridRow.commentText);
            let params = {
                "snTransHistRecord":             this.domain.selectedGridRow,
                "businessUnit":            this.domain.selectedGridRow.businessUnit,
                "isReactivating":           isReactivating? true: false,
                "isUpdating":              !isDeleting && this.domain.selectedGridRow.snTransHistPk > 0 ? true : false,
                "isDeleting" :             isDeleting? true: false,
            };
            // if((params.isUpdating) && !this.validateData()){
            //     return;
            // }
            this.dataService.updateDelTraceElemTransactions( params ).then( data =>{
                $log.info( "saveDataToDb result: ", data );
                if ( data.data.message ) {
                    if(data.data.message != "NO_CHANGES_MADE"){
                        this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                        angular.element( "#warningMessTraceElemTransParent" ).modal( "show" );
                    }
                } else {
                    if ( params.isUpdating && !params.isReactivating) {
                        this.domain.transDataGridResults[this.domain.currentRecordIndex] = data.data.snTransHistRecord;
                    } else if(params.isDeleting || params.isReactivating) {
                        if ( this.domain.transDataGridResults && this.domain.transDataGridResults.length > 0 ) {
                            let rowIndex = this.domain.transDataGridResults.indexOf( this.domain.selectedGridRow );
                            if ( rowIndex > -1 ) {
                                this.domain.transDataGridResults.splice( rowIndex, 1 );
                            }
                        }
                        this.domain.selectedGridRow = null;
                        this.domain.originalRecord = null;
                        this.$state.go( "app.traceableelementtransactions.traceableelementtransactionslist", {},  { "reload": 'app.traceableelementtransactions.traceableelementtransactionslist' } );
                        return;
                    }
                    
                    this.setRecord( data.data.snTransHistRecord);
                }
            });
        }
    }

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
