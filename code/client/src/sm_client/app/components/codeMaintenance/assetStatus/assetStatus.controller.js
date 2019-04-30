// LINT_TAG 7FAE2A5A413548576C510D027532901E707F6FE620E5D85340EEF0EA6253094F
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class AssetStatusController extends CodeMaintenanceController {
    constructor(assetstatusservice, dataService, $state, assetstatusdomain, $stateParams, $q, $scope) {
        super('assetStatus', dataService, assetstatusdomain, $state, $stateParams, $q, $scope);
        this.domain = assetstatusdomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.assetStatusService = assetstatusservice;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        if($stateParams && $stateParams.accessType && $stateParams.accessType == "E"){
            this.domain.viewOnly = false;
        }else{
            this.domain.viewOnly = true;
        }
        
        let self = this;
        $scope.$on('UPDATE_LANG', function ( ) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', ( ) => {
            $log.info("OperationCodeController tip:logout");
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

    triggerSave(){
        this.segmentScope.$broadcast('SAVE_DATA');
    }

    saveData(record){

        let params = {
            isNew: this.domain.newRecord,
            businessUnit: this.userData.businessUnit,
            gtStatusCode: record.gtStatusCode,
            statusDesc: record.statusDesc,
            status: "A",
            preventModUsage : record.preventModUsage,
            preventTransChkOut : record.preventTransChkOut,
            recalcCalDueChkOutEmp : record.recalcCalDueChkOutEmp,
            recalcCalDueChkOutSup : record.recalcCalDueChkOutSup,
            recalcCalDueTransOut : record.recalcCalDueTransOut,
            preventToolsFromReport : record.preventToolsFromReport
        }

        this.saveUpdateAssetStatus( params )
            .then( data => {
                $log.info( 'saveUpdateAssetStatus: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessassetStatusFormView').modal('show');
                } else {
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push(params);
                        this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                    } else {
                        this.domain.originalGridData[this.domain.currentRecordIndex].statusDesc   = data.statusDesc;
                    }
                    this.domain.currentSelectedRecord.gtStatusCode = data.gtStatusCode;
                    this.domain.currentSelectedRecord.statusDesc = data.statusDesc;
                    
                    this.domain.currentSelectedRecord.preventModUsage = data.preventModUsage == "T" ? "T" : "F";
                    this.domain.currentSelectedRecord.preventTransChkOut = data.preventTransChkOut == "T" ? "T" : "F";
                    this.domain.currentSelectedRecord.recalcCalDueChkOutEmp = data.recalcCalDueChkOutEmp  == "T" ? "T" : "F";
                    this.domain.currentSelectedRecord.recalcCalDueChkOutSup = data.recalcCalDueChkOutSup  == "T" ? "T" : "F";
                    this.domain.currentSelectedRecord.recalcCalDueTransOut = data.recalcCalDueTransOut == "T" ? "T" : "F";
                    this.domain.currentSelectedRecord.preventToolsFromReport = data.preventToolsFromReport == "T" ? "T" : "F";

                    this.domain.saveCancel();
                    this.segmentScope.$broadcast('RECORD_CHANGED');
                }
            } );
        
    }

    cancelData(){
        if(this.domain.newRecord){
            if(this.domain.currentSelectedRecord){
                this.domain.saveCancel();
                this.segmentScope.$broadcast('CANCEL_DATA');
            }else{
                this.domain.saveCancel();
                this.navToQueryTab();
            }
        }else{
            this.domain.saveCancel();
            this.segmentScope.$broadcast('CANCEL_DATA');
        }
        
    }

    createNewSegment(){
        this.domain.createRecord();
        this.navToFormViewTab();
        this.segmentScope.$broadcast('CREATE_DATA');
    }

    triggerDelete(){
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#cmWarningDelete').modal('show');
    }

    deleteSegment(){

        let params = {
            isNew: false,
            businessUnit: this.userData.businessUnit,
            gtStatusCode: this.domain.currentSelectedRecord.gtStatusCode,
            statusDesc: this.domain.currentSelectedRecord.statusDesc,
            status: "I",
            preventModUsage : this.domain.currentSelectedRecord.preventModUsage,
            preventTransChkOut : this.domain.currentSelectedRecord.preventTransChkOut,
            recalcCalDueChkOutEmp : this.domain.currentSelectedRecord.recalcCalDueChkOutEmp,
            recalcCalDueChkOutSup : this.domain.currentSelectedRecord.recalcCalDueChkOutSup,
            recalcCalDueTransOut : this.domain.currentSelectedRecord.recalcCalDueTransOut,
            preventToolsFromReport : this.domain.currentSelectedRecord.preventToolsFromReport
        }
        this.deleteAssetStatusQueryScreen( params )
            .then( data => {
                $log.info( 'deleteAssetStatusQueryScreen: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessassetStatusFormView').modal('show');
                } else {
                    this.domain.originalGridData.splice(this.domain.currentRecordIndex,1);
                    if(this.domain.originalGridData.length > 0){
                        if(this.domain.currentRecordIndex == 0){
                            this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
                        }else{
                            this.domain.currentRecordIndex--;
                            this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
                        }
                        this.domain.saveCancel();
                        this.segmentScope.$broadcast('DELETE_DATA');
                    }else{
                        this.domain.currentSelectedRecord = null;
                        this.domain.saveCancel();
                        this.navToQueryTab();
                    }
                }
            } );
    }

    reactivateSegment(){

        let params = {
            isNew: false,
            businessUnit: this.userData.businessUnit,
            gtStatusCode: this.domain.currentSelectedRecord.gtStatusCode,
            statusDesc: this.domain.currentSelectedRecord.statusDesc,
            status: "A",
            preventModUsage : this.domain.currentSelectedRecord.preventModUsage,
            preventTransChkOut : this.domain.currentSelectedRecord.preventTransChkOut,
            recalcCalDueChkOutEmp : this.domain.currentSelectedRecord.recalcCalDueChkOutEmp,
            recalcCalDueChkOutSup : this.domain.currentSelectedRecord.recalcCalDueChkOutSup,
            recalcCalDueTransOut : this.domain.currentSelectedRecord.recalcCalDueTransOut,
            preventToolsFromReport : this.domain.currentSelectedRecord.preventToolsFromReport
        }
        this.deleteAssetStatusQueryScreen( params )
            .then( data => {
                $log.info( 'deleteAssetStatusQueryScreen: ', data );
                if ( data.data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessassetStatusFormView').modal('show');
                } else {
                    this.domain.originalGridData.splice(this.domain.currentRecordIndex,1);
                    if(this.domain.originalGridData.length > 0){
                        if(this.domain.currentRecordIndex == 0){
                            this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
                        }else{
                            this.domain.currentRecordIndex--;
                            this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
                        }
                        this.domain.saveCancel();
                        this.segmentScope.$broadcast('DELETE_DATA');
                    }else{
                        this.domain.currentSelectedRecord = null;
                        this.domain.saveCancel();
                        this.navToQueryTab();
                    }
                }
            } );
    }

    prevRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex < this.domain.originalGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.originalGridData.length - 1;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.originalGridData.length - 1 ) ) ? true : false;
    }

    navToListTab(){
        this.$state.go('app.codemaintenance.assetstatus.assetstatuslist');
    }

    navToQueryTab(){
        this.$state.go('app.codemaintenance.assetstatus.assetstatusquery');
    }

    navToFormViewTab(){
        this.$state.go('app.codemaintenance.assetstatus.assetstatusformview');
    }

    convertCheckbox(value) {
        if (value == true) {
            return 'T';
        } else if (value == false) {
            return 'F';
        } else {
            return null;
        }
    }

    saveUpdateAssetStatus(params) {
        return this.dataService.saveUpdateAssetStatus(params).then(result => result.data);
    }

    deleteAssetStatusQueryScreen(params) {
        return this.dataService.deleteAssetStatus(params).then(result => result.data);
    }
}

export default AssetStatusController;
