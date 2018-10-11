// LINT_TAG A408C648F47D722E5142FFC529B56328D1280E9B99B9885C477340C23C7ABCCA
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class CustomerMasterController extends CodeMaintenanceController {
    constructor(customermasterservice, dataService, $state, customermasterdomain, $stateParams, $q, $scope) {
        super('customerMaster', dataService, customermasterdomain, $state, $stateParams, $q, $scope);
        this.domain = customermasterdomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.customerMasterService = customermasterservice;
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
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info("CustomerMasterController tip:logout");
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

/*     triggerSave(){
        this.segmentScope.$broadcast('SAVE_DATA');
    }

    saveData(record){

        let params = {
            isNew: this.domain.newRecord,
            complaintRecord: record,
            businessUnit: this.userData.businessUnit
        }

        this.dataService.saveUpdateCustomerMaster( params )
            .then( data => {
                $log.info( 'saveUpdateCustomerMaster: ', data );
                if ( data.data.message ) {
                    if ( data.data.message == "DUPLICATE_COMPLAINT_CODE" ) {
                        this.segmentScope.$emit("SET_WARNING_MESS",this.vari[0].DUPLICATE_COMPLAINT_CODE);
                        angular.element('#warningMess').modal('show');
                    }else{
                        this.segmentScope.$emit("SET_WARNING_MESS",data.data.message);
                        angular.element('#warningMess').modal('show');
                    }
                } else {
                    this.domain.currentSelectedRecord = data.data.complaintRecord;
                    if ( this.domain.newRecord == true ) {
                        this.domain.customerListGridData.push( data.data.complaintRecord );
                        this.domain.currentRecordIndex = ( this.domain.customerListGridData.length - 1 );
                    } else {
                        this.domain.customerListGridData[this.domain.currentRecordIndex] = data.data.complaintRecord;
                    }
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
            complaintRecord: this.domain.currentSelectedRecord,
            businessUnit: this.userData.businessUnit
        }
        params.complaintRecord.RStatus = "I";

        this.dataService.saveUpdateCustomerMaster( params )
            .then( data => {
                $log.info( 'saveUpdateCustomerMaster: ', data );
                if ( data.data.message ) {
                    this.segmentScope.$emit("SET_WARNING_MESS",data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.customerListGridData.splice(this.domain.currentRecordIndex,1);
                    if(this.domain.customerListGridData.length > 0){
                        if(this.domain.currentRecordIndex == 0){
                            this.domain.currentSelectedRecord = this.domain.customerListGridData[this.domain.currentRecordIndex];
                        }else{
                            this.domain.currentRecordIndex--;
                            this.domain.currentSelectedRecord = this.domain.customerListGridData[this.domain.currentRecordIndex];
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
            complaintRecord: this.domain.currentSelectedRecord,
            businessUnit: this.userData.businessUnit
        }
        params.complaintRecord.RStatus = "A";

        this.dataService.saveUpdateCustomerMaster( params )
            .then( data => {
                $log.info( 'saveUpdateCustomerMaster: ', data );
                if ( data.data.message ) {
                    this.segmentScope.$emit("SET_WARNING_MESS",data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.customerListGridData.splice(this.domain.currentRecordIndex,1);
                    if(this.domain.customerListGridData.length > 0){
                        if(this.domain.currentRecordIndex == 0){
                            this.domain.currentSelectedRecord = this.domain.customerListGridData[this.domain.currentRecordIndex];
                        }else{
                            this.domain.currentRecordIndex--;
                            this.domain.currentSelectedRecord = this.domain.customerListGridData[this.domain.currentRecordIndex];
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
        if (this.domain.customerListGridData && this.domain.customerListGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.customerListGridData[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.customerListGridData && this.domain.customerListGridData.length > 1 && this.domain.currentRecordIndex < this.domain.customerListGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.customerListGridData[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.customerListGridData && this.domain.customerListGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.customerListGridData[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.customerListGridData && this.domain.customerListGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.customerListGridData.length - 1;
            this.setRecord(this.domain.customerListGridData[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.customerListGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.customerListGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.customerListGridData.length - 1 ) ) ? true : false;
    }

    */

    navToListTab(){
        this.$state.go('app.codemaintenance.customermaster.customermasterlist');
    }

    navToQueryTab(){
        this.$state.go('app.codemaintenance.customermaster.customermasterquery');
    }

    navToFormViewTab(){
        this.$state.go('app.codemaintenance.customermaster.customermastergeneral');
    }


}

export default CustomerMasterController;
