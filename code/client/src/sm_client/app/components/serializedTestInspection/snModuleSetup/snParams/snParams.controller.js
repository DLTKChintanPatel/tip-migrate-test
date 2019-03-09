// LINT_TAG 9FE49F8964F5E0E08C39C022EE312BD2F33610CD06E3C3C4C8017FCE62118668
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../components.controller';

class SnParamsController extends ComponentController {
    constructor(name, dataService, snparamsdomain, snparamsservice, $state, $stateParams, $q, $scope) {
        super(name, dataService, $state, $q, $scope);
        this.domain = snparamsdomain;
        this.snparamsservice = snparamsservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.snParamsScope = $scope;
        this.$state = $state;
        this.vari = this.dataService.returnLanguage();
        var self = this;
    }

    // Navigation
    prevRecord () {
        $log.info( 'prevRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.snParamsGridData && this.domain.snParamsGridData.length > 1 && this.domain.currentSnParamsRecordIndex > 0 ) {
                this.domain.currentSnParamsRecordIndex--;
                this.setRecord( this.domain.snParamsGridData[this.domain.currentSnParamsRecordIndex] );
            }
        }
    }

    nextRecord () {
        $log.info( 'nextRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.snParamsGridData && this.domain.snParamsGridData.length > 1 && this.domain.currentSnParamsRecordIndex < this.domain.snParamsGridData.length - 1 ) {
                this.domain.currentSnParamsRecordIndex++;
                this.setRecord( this.domain.snParamsGridData[this.domain.currentSnParamsRecordIndex] );
            }
        }
    }

    firstRecord () {
        $log.info( 'firstRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.snParamsGridData && this.domain.snParamsGridData.length > 1 ) {
                this.domain.currentSnParamsRecordIndex = 0;
                this.setRecord( this.domain.snParamsGridData[this.domain.currentSnParamsRecordIndex] );
            }
        }
    }

    lastRecord () {
        $log.info( 'lastRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.snParamsGridData && this.domain.snParamsGridData.length > 1 ) {
                this.domain.currentSnParamsRecordIndex = this.domain.snParamsGridData.length - 1;
                this.setRecord( this.domain.snParamsGridData[this.domain.currentSnParamsRecordIndex] );
            }
        }
    }

    checkIfUnsavedDataAvailable () {
        if ( this.domain.dataChanged) {
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
            angular.element( "#snParamsParentWarningModal" ).modal( "show" );
            return true;
        }
        return false;
    }

    setRecord ( record ) {
        this.domain.selectedListRow = record;
        this.domain.originalRecord = angular.copy(this.domain.selectedListRow);
        this.resetFlags();
        this.snParamsScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
        this.parentRecordChanged();
        this.domain.selectedListRow.revisionDateString = this.dateToFrmtDateDetailed(this.domain.selectedListRow.revisionDate);
    }

    dataChanged(){
        this.domain.dataChanged = true
        this.domain.saveDataDisable = false;
        this.domain.recordNotEditing = false;
        this.snParamsScope.$broadcast('RECORD_EDITABLE_NON_EDITABLE');
    }

    cancelEdit(){
        this.resetFlags();
        this.domain.selectedListRow = angular.copy(this.domain.originalRecord);
        this.snParamsScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' ); 
    }

    resetFlags(){
        this.domain.dataChanged = false
        this.domain.saveDataDisable = true;
        this.domain.recordNotEditing = true;
    }

    checkSaveDataFlag () {
        return this.domain.saveDataDisable;
    }

    allowPrev () {
        return ( this.domain.snParamsGridData && this.domain.currentViewDpmResultsRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.snParamsGridData && this.domain.currentViewDpmResultsRecordIndex < ( this.domain.snParamsGridData.length - 1 ) ) ? true : false;
    }

    createNewRevision(){
        if(this.domain.selectedListRow && this.domain.selectedListRow.snsetupSn > 0){
            if(this.domain.selectedListRow.isActive == 'F'){
                this.warningYesNoMessage = this.vari[0].DO_YOU_WISH_TO_REVERT
                angular.element("#snParamsYesNoParentWarningModal").modal("show");
                this.softWarningMessageClickYes = this.dataChanged;
                this.softWarningMessageClickNo = null;
            }
            else{
                this.dataChanged();
            }
            
        }
    }

    saveWarningPrompt(){
        if(this.domain.selectedListRow && this.domain.selectedListRow.snsetupSn > 0){
            this.warningYesNoMessage = this.vari[0].DO_YOU_WISH_TO_UPDATE_SNSETUP;
            angular.element("#snParamsYesNoParentWarningModal").modal("show");
            this.softWarningMessageClickYes = this.saveDataToDb;
            this.softWarningMessageClickNo = null;
        }
        else{
            this.warningMessage = this.vari[0].PLEASER_SELECT_A_RECORD_BEFORE_SAVING
            angular.element("#snParamsParentWarningModal").modal("show");
        }
    }

    saveDataToDb(){
        if(this.domain.selectedListRow && this.domain.selectedListRow.snsetupSn > 0){
            this.domain.selectedListRow.commentsText = this.removeHeadAndBodyTagsFromHTML(this.domain.selectedListRow.commentsText);
            let params ={
                snSetupRecord: this.domain.selectedListRow,
                businessUnit: this.domain.selectedListRow.businessUnit
            }
            this.dataService.updateSnSetup(params).then(data =>{
                if(data.data.message){
                    this.warningMessage = data.data.message
                    angular.element("#snParamsParentWarningModal").modal("show");
                }
                else{
                    if(data.data.snSetupRecord){
                        this.resetFlags();
                        this.domain.selectedListRow.isActive = "F";
                        data.data.snSetupRecord.isActive = "T";
                        this.domain.currentSnParamsRecordIndex = 0;
                        this.domain.selectedListRow = {};
                        this.domain.selectedListRow = data.data.snSetupRecord;
                        this.domain.selectedListRow.revisionDateString = this.dateToFrmtDateDetailed(this.domain.selectedListRow.revisionDate);
                        this.domain.originalRecord = angular.copy(this.domain.selectedListRow);
                        this.domain.snParamsGridData.splice(0,0,this.domain.selectedListRow);
                        this.$state.go( this.$state.current.name, {},  { "reload": this.$state.current.name } );
                    }
                }
            })
        }
    }

}
export default SnParamsController;
