// LINT_TAG B3F9E9CED17EAE2AEBEE933656E6F95929D0EF305B0DA6489587241AD43625AB
'use strict';
import $log from 'hlog';
//import TrainingManagementController from '../../trainingManagement.controller';
import ComponentController from '../../../components.controller';


class TmPersonnelToSkillRelationController extends ComponentController {
    constructor ( name, dataService, tmpersonneltoskillrelationdomain, tmpersonneltoskillrelationservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = tmpersonneltoskillrelationdomain;
        this.Scope = $scope.vm;
        this.parentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.tmpersonneltoskillrelationservice = tmpersonneltoskillrelationservice;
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
            $log.info("TmClassSchedulingController tip:logout");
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

        this.loadTmPwAdmin();

    }

    loadTmPwAdmin(){
        if(!this.domain.tmPwadmin || !this.domain.tmPwadmin.businessUnit){
            let params = {
                businessUnit: this.userData.businessUnit
            }
            this.dataService.getTmPwadmin(params).then(data =>{
                if(data.data.message){
                    this.warningMessage = data.data.message;
                    angular.element("#tmPersonnelToSkillRelParentWarningModal").modal("show");
                }
                else{
                    this.domain.tmPwadmin = data.data.tmPwadmin
                }
            })
        }
    }


    checkSaveDataFlag () {
        return this.domain.saveDataDisable;
    }

    setRecord ( record, scope ) {
        // this.domain.modifiedCritRecord = null;
        this.domain.selectedListRow = record;
        this.domain.originalRecord = angular.copy(this.domain.selectedListRow);
        this.domain.recordCreationInProcess = false;
        this.domain.dataChanged = false;
        this.domain.deleteDisable =  false;
        this.domain.createNewDisable =  false;
        this.domain.saveDataDisable = true;
        // this.domain.headerDisable = false;
        this.parentScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
    }

    // Navigation
    prevRecord () {
        $log.info( 'prevRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentTmPersonalToSkillRelationRecordIndex > 0 ) {
                this.domain.currentTmPersonalToSkillRelationRecordIndex--;
                this.setRecord( this.domain.currentGridResults[this.domain.currentTmPersonalToSkillRelationRecordIndex], this.Scope );
            }
        }
    }

    nextRecord () {
        $log.info( 'nextRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentTmPersonalToSkillRelationRecordIndex < this.domain.currentGridResults.length - 1 ) {
                this.domain.currentTmPersonalToSkillRelationRecordIndex++;
                this.setRecord( this.domain.currentGridResults[this.domain.currentTmPersonalToSkillRelationRecordIndex], this.Scope );
            }
        }
    }

    firstRecord () {
        $log.info( 'firstRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentTmPersonalToSkillRelationRecordIndex = 0;
                this.setRecord( this.domain.currentGridResults[this.domain.currentTmPersonalToSkillRelationRecordIndex], this.Scope );
            }
        }
    }

    lastRecord () {
        $log.info( 'lastRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentTmPersonalToSkillRelationRecordIndex = this.domain.currentGridResults.length - 1;
                this.setRecord( this.domain.currentGridResults[this.domain.currentTmPersonalToSkillRelationRecordIndex], this.Scope );
            }
        }
    }

    deleteWarning(){
        this.warningYesNoMessage = this.vari[0].ARE_YOU_SURE_YOU_WANT_TO_DELETE_THIS_RECORD;
        angular.element( "#tmSkillLevelYesNoParentWarningModal" ).modal( "show" );
        this.softWarningMessageClickYes = this.deleteRecord
    }

    deleteRecord(){
        this.saveDataToDb(true, false);
    }

    allowPrev () {
        return ( this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentTmPersonalToSkillRelationRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentTmPersonalToSkillRelationRecordIndex < ( this.domain.currentGridResults.length - 1 ) ) ? true : false;
    }

    isTmSkillRelationByPersonnelViewOnly(){
        let isViewOnly = false;
        if(this.domain.accessType != 'E' || !this.domain.selectedListRow || this.domain.selectedListRow.businessUnit != this.userData.businessUnit){
            isViewOnly = true;
        }
        return isViewOnly;
    }

    validateData(){
        let isValid = true;
        this.warningMessage = "";
        if(!this.domain.selectedListRow.skillLevel){
            this.warningMessage = this.vari[0].PLEASE_ENTER_SKILL_LEVEL;
        }
        else if(!this.domain.selectedListRow.trainingType){
            this.warningMessage = this.vari[0].PLEASE_ENTER_TRAINING_TYPE;
        }
        else if(!this.domain.selectedListRow.skillClass){
            this.warningMessage = this.vari[0].PLEASE_ENTER_SKILL_CLASSIFICATION;
        }

        if(this.warningMessage){
            isValid = false;
            angular.element( "#tmPersonnelToSkillRelParentWarningModal" ).modal( "show" );
        }
        return isValid;
    }

    
    checkIfUnsavedDataAvailable(){
        if(this.domain.dataChanged){
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING
            angular.element( "#tmPersonnelToSkillRelParentWarningModal" ).modal( "show" );
            return true
        }
        return false;
    }

}

export default TmPersonnelToSkillRelationController;
