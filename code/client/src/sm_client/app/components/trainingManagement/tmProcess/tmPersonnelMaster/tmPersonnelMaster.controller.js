// LINT_TAG 4DBF348B59A77A8268F6D9CA7F9DD215D7AFA60D0E99E2DC142EEA54F474DCBE
'use strict';
import $log from 'hlog';
//import TrainingManagementController from '../../trainingManagement.controller';
import ComponentController from '../../../components.controller';
import { showPersonnelToSkillRelPromptModal } from '../../../common/personnelToSkillRelPrompt/personnelToSkillRelPrompt.controller';



class TmPersonnelMasterController extends ComponentController {
    constructor ( name, dataService, tmpersonnelmasterdomain, tmpersonnelmasterservice, $state, $stateParams, $q, $scope,$compile, $timeout ) {
        super( name, dataService, $state, $q, $scope, $compile );
        this.domain = tmpersonnelmasterdomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.tmPersonnelMasterService = tmpersonnelmasterservice;
        this.vari = this.dataService.returnLanguage();
        this.$compile = $compile;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }
        
        let self = this;
        $scope.$on('UPDATE_LANG', function ( ) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', ( ) => {
            $log.info("TmPersonnelMasterController tip:logout");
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
                tmPersonnelDTO: [record],
                businessUnit: this.userData.businessUnit
            };
            this.saveOrUpdatePersonnelMaster( params )
                .then( data => {
                    $log.info( 'saveOrUpdatePersonnelMaster: ', data );
                    if ( data.message ) {
                        this.parentScope.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element("#warningMessTmClassScheduling").modal("show");
                    } else {
                        //DDD 2/15/19: this creating and updating code does not work, when it is fixed the code for prompting user to skill relation update will be working
                        if(this.domain.loginIdModified && !this.domain.newRecord){
                            let oldRecord = this.domain.currentSelectedRecord;
                            this.showPersonnelToSkillRelPrompt(oldRecord, params.tmPersonnelDTO[0])
                        }
                        this.domain.currentSelectedRecord = data.tmPersonnelDTO[0];
                        if ( this.domain.newRecord == true ) {
                            this.domain.originalGridData.push( data.tmPersonnelDTO[0] );
                            this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                        } else {
                            this.domain.originalGridData[this.domain.currentRecordIndex] = data.tmPersonnelDTO[0];
                        }
                        this.domain.saveCancel();
                        this.segmentScope.$broadcast('RECORD_CHANGED');
                        this.domain.loginIdModified = false;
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
        this.domain.loginIdModified = false;
        
    }

    createNewSegment(){
        this.domain.createRecord();
        let record = {
            businessUnit: this.userData.businessUnit,
            updatePersonnelToSkillRel: 'F',
            followupSurveyReq: 'F',
            refresherCourseOnly:'F',
            certificateReq:'F',
            gradeReq:'F',
            testingReq:'F',
            registrationNotificationSent:'F',
            attachmentGrp2 : 0,
            budgetApproved : 'F',
            trainingClassSn : 0,
            tmTrainingClassPk: 0,
            attachmentGrp : 0,
            surveyReq: 'F',
            rstatus : 'A'
        }
        this.domain.currentSelectedRecord = record;
        this.$state.go( "app.trainingmanagement.tmpersonnelmaster.personnelmaster", {},  { "reload": 'app.trainingmanagement.tmpersonnelmaster.personnelmaster' } );
    }

    triggerDelete(){
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#cmWarningDelete').modal('show');
    }

    deleteSegment(){

        let params = {
            isNew: false,
            tmPersonnelDTO: this.domain.currentSelectedRecord,
            businessUnit: this.userData.businessUnit
        }
        params.tmPersonnelDTO.RStatus = "I";

        this.saveOrUpdatePersonnelMaster( params )
            .then( data => {
                $log.info( 'saveOrUpdatePersonnelMaster: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessTmClassScheduling').modal('show');
                } else {
                    this.domain.originalGridData.splice(this.domain.currentRecordIndex, 1);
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
            tmPersonnelDTO: this.domain.currentSelectedRecord,
            businessUnit: this.userData.businessUnit
        }
        params.tmPersonnelDTO.RStatus = "A";

        this.saveOrUpdatePersonnelMaster( params )
            .then( data => {
                $log.info( 'saveOrUpdatePersonnelMaster: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessTmClassScheduling').modal('show');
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
        record.plannedStartDate = this.frmtDateToDate( record.plannedStartDate );
        record.plannedEndDate = this.frmtDateToDate( record.plannedEndDate );
        record.dateModified = this.frmtDateToDate( record.dateModified );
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
        this.$state.go('app.trainingmanagement.tmpersonnelmaster.tmpersonnelmasterlist');
    }

    navToQueryTab(){
        this.$state.go('app.trainingmanagement.tmpersonnelmaster.tmpersonnelmasterquery');
    }

    navToFormViewTab(){
        this.$state.go('app.trainingmanagement.tmpersonnelmaster.personnelmaster');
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

    saveOrUpdatePersonnelMaster(params) {
        return this.dataService.saveOrUpdatePersonnelMaster(params).then(result => result.data);
    }

    showPersonnelToSkillRelPrompt(oldRecord, newRecord){
        showPersonnelToSkillRelPromptModal(this, oldRecord, newRecord);
    }

    isScreenReadOnly(){
        let isReadOnly = false; //|| !this.domain.currentSelectedRecord
        if(this.domain.accessType != 'E'  || this.domain.currentSelectedRecord.rstatus != 'A' || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit){
            isReadOnly = true;
        }
        return isReadOnly;
    }
}

export default TmPersonnelMasterController;
