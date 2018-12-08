// LINT_TAG A7C1FF72002CCB2FEFDCEE5C4582606E532E77C3452FA87CED08C90F83AE5F49
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class DMTaskCodeController extends CodeMaintenanceController {
    constructor(dmtaskcodeservice, dataService, $state, dmtaskcodedomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('dmTaskCode', dataService, dmtaskcodedomain, $state, $stateParams, $q, $scope, messageDialogBoxService);
        this.domain = dmtaskcodedomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.dmTaskCodeService = dmtaskcodeservice;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        $log.info("StateParams:", $stateParams);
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

    saveData(record, memoText, textUpdated){
       let param  = {
        businessUnit: this.userData.businessUnit,
        appliesToDM: record.appliesToDM,
        taskPlanMtsn:561,
        attachGrpTaskPlan:585,
        taskCode: record.taskCode,
        taskDesc: record.taskDesc,
        isDeleted:false,
        rstatus:"A",
        taskPlanCompletion: record.taskPlanCompletion,
    }

        this.dataService.updateDMTaskCode( param )
            .then( data => {
                $log.info( 'updateDMTaskCode: ', data );
                if ( data.data.message ) {
                    if ( data.data.message == "DUPLICATE_TASK_CODE" ) {
                        this.segmentScope.$emit("SET_WARNING_MESS",this.vari[0].DUPLICATE_TASK_CODE);
                        angular.element('#warningMess').modal('show');
                    }else if( data.data.message == "ENTER_VALID_SKILL_LEVEL" ){
                        this.segmentScope.$emit("SET_WARNING_MESS",this.vari[0].ENTER_VALID_SKILL_LEVEL);
                        angular.element('#warningMess').modal('show');
                    }else{
                        this.segmentScope.$emit("SET_WARNING_MESS",data.data.message);
                        angular.element('#warningMess').modal('show');
                    }
                } else {
                    this.domain.currentSelectedRecord = data.data.taskRecord;
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push( data.data.taskRecord );
                        this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                    } else {
                        this.domain.originalGridData[this.domain.currentRecordIndex] = data.data.taskRecord;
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
        this.navToFormViewTab({'createData': true});
        this.segmentScope.$broadcast('CREATE_DATA');
    }

    triggerDelete(){
        let warningMessage = this.vari[0].DELETE_REC_YES_NO;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.updateRecord(this.domain.currentSelectedRecord, "A");
                }
            });
    }

    updateRecord(record, status) {        
        let params = angular.copy(record);
        params.isDeleted = true;
        param.rstatus = status;
        this.dataService.updateDMTaskCode( params )
            .then( data => {
                $log.info( 'updateDMTaskCode: ', data );
                if ( !data.data.message ) {
                    this.segmentScope.$emit("SET_WARNING_MESS",data.data.message);
                    angular.element('#warningMess').modal('show');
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
            });
    }

    reactivateSegment(){

        let params = {
            isNew: false,
            taskRecord: this.domain.currentSelectedRecord,
            businessUnit: this.userData.businessUnit
        }
        params.taskRecord.RStatus = "A";

        this.dataService.updateDMTaskCode( params )
            .then( data => {
                $log.info( 'updateDMTaskCode: ', data );
                if ( data.data.message ) {
                    this.segmentScope.$emit("SET_WARNING_MESS",data.data.message);
                    angular.element('#warningMess').modal('show');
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
        this.$state.go('app.dmtaskcode.dmtaskcodelist');
    }

    navToQueryTab(){
        this.$state.go('app.dmtaskcode.dmtaskcodequery');
    }

    navToFormViewTab(params){
        this.$state.go('app.dmtaskcode.dmtaskcodeformview', params);
    }


}

export default DMTaskCodeController;
