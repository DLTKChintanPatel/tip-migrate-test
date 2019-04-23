// LINT_TAG 40E214ED0FFC08E62AD45DB3BA505F50E665D14E1ECCF49A16F4CACDC6C41CF9
'use strict';
import $log from 'hlog';
import TrainingManagementController from '../../trainingManagement.controller';

class TmSetupController extends TrainingManagementController {
    constructor(tmsetupservice, dataService, $state, tmsetupdomain, $stateParams, $q, $scope) {
        super('tmSetup', dataService, tmsetupdomain, tmsetupservice, $state, $stateParams, $q, $scope);
        this.domain = tmsetupdomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.tmSetupService = tmsetupservice;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        if($stateParams && $stateParams.accessType && $stateParams.accessType == "E"){
            this.domain.viewOnly = false;
        }else{
            this.domain.viewOnly = true;
        }

        if($stateParams && $stateParams.module){
            this.domain.module = $stateParams.module;
        }
        
        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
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
        //this.segmentScope.$broadcast('SAVE_DATA');
    }

    saveData(record){

        // let params = {
        //     jobTypeRecord: record,
        //     businessUnit: this.userData.businessUnit
        // }

        // this.dataService.saveUpdateTmJobCode( params )
        //     .then( data => {
        //         $log.info( 'tmjobCode: ', data );
        //         if ( data.data.message ) {
        //             if ( data.data.message == "DUPLICATE_JOB_CODE" ) {
        //                 this.segmentScope.$emit("SET_WARNING_MESS",this.vari[0].DUPLICATE_JOB_CODE);
        //                 angular.element('#warningMess').modal('show');
        //             }else{
        //                 this.segmentScope.$emit("SET_WARNING_MESS",data.data.message);
        //                 angular.element('#warningMess').modal('show');
        //             }
        //         } else {
        //             this.domain.currentSelectedRecord = data.data.jobTypeRecord;
        //             if ( this.domain.newRecord == true ) {
        //                 this.domain.originalGridData.push( data.data.jobTypeRecord );
        //                 this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
        //             } else {
        //                 this.domain.originalGridData[this.domain.currentRecordIndex] = data.data.jobTypeRecord;
        //             }
        //             this.domain.saveCancel();
        //             this.segmentScope.$broadcast('RECORD_CHANGED');
        //         }
        //     } );
        
    }

    cancelData(){
        this.domain.saveCancel();
        this.segmentScope.$broadcast('CANCEL_DATA');
    }

    createNewSegment(){
        this.domain.modifyRecord();
        this.segmentScope.$broadcast('CREATE_DATA');
    }

    // prevRecord() {
    //     if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex > 0) {
    //         this.domain.currentRecordIndex--;
    //         this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
    //     }
    // }

    // nextRecord() {
    //     if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex < this.domain.originalGridData.length - 1) {
    //         this.domain.currentRecordIndex++;
    //         this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
    //     }
    // }

    // firstRecord() {
    //     if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
    //         this.domain.currentRecordIndex = 0;
    //         this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
    //     }
    // }

    // lastRecord() {
    //     if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
    //         this.domain.currentRecordIndex = this.domain.originalGridData.length - 1;
    //         this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
    //     }
    // }

    // setRecord(record) {
    //     this.domain.currentSelectedRecord = record;
    //     this.segmentScope.$broadcast('RECORD_CHANGED');
    // }

    allowPrev () {
        return ( this.domain.originalGridData && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.originalGridData && this.domain.isEditing && this.domain.currentRecordIndex < ( this.domain.originalGridData.length - 1 ) ) ? true : false;
    }

    navToValidationTab(){
        this.$state.go('app.trainingmanagement.tmsetup.tmsetupvalidation');
    }

    detailedRevisionDate(){
        if(this.domain.currentSelectedRecord){
            this.domain.currentSelectedRecord.revisionDateString = this.dateToFrmtDateDetailed(this.domain.currentSelectedRecord.revisionDate);
        }
    }

}

export default TmSetupController;
