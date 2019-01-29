// LINT_TAG E2CD7FA76C1CA080C0D8E74478F87836CE8547CB9F9C6F499D139DF43F2A8BB4
'use strict';
import $log from 'hlog';
//import TrainingManagementController from '../../trainingManagement.controller';
import ComponentController from '../../../components.controller';


class TmPersonnelMasterController extends ComponentController {
    constructor ( name, dataService, tmpersonnelmasterdomain, tmpersonnelmasterservice, $state, $stateParams, $q, $scope, $timeout ) {
    //constructor(tmpersonnelmasterservice, dataService, $state, tmpersonnelmasterdomain, $stateParams, $q, $scope, $compile) {
        //super('tmPersonnelMaster', dataService, tmpersonnelmasterdomain, $state, $stateParams, $q, $scope, $compile);
        super( name, dataService, $state, $q, $scope );
        this.domain = tmpersonnelmasterdomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.tmPersonnelMasterService = tmpersonnelmasterservice;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        // if($stateParams && $stateParams.accessType && $stateParams.accessType == "E"){
        //     this.domain.viewOnly = false;
        // }else{
        //     this.domain.viewOnly = true;
        // }
        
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
                tmBusinessUnitScheduleDTO: record,
                businessUnit: this.userData.businessUnit,
                isClassUpdated: true
            };

            this.saveUpdateClassScheduling( params )
                .then( data => {
                    $log.info( 'saveUpdateClassScheduling: ', data );
                    if ( data.message ) {
                        this.parentScope.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element("#warningMessTmClassScheduling").modal("show");
                    } else {
                        this.domain.currentSelectedRecord = data.tmBusinessUnitScheduleDTO[0];
                        if ( this.domain.newRecord == true ) {
                            this.domain.originalGridData.push( data.tmBusinessUnitScheduleDTO[0] );
                            this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                        } else {
                            this.domain.originalGridData[this.domain.currentRecordIndex] = data.tmBusinessUnitScheduleDTO[0];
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
            tmBusinessUnitScheduleDTO: this.domain.currentSelectedRecord,
            businessUnit: this.userData.businessUnit,
            isClassUpdated: true
        }
        params.tmBusinessUnitScheduleDTO.RStatus = "I";

        this.saveUpdateClassScheduling( params )
            .then( data => {
                $log.info( 'saveUpdateClassScheduling: ', data );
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

    reactivateSegment(){

        let params = {
            isNew: false,
            tmBusinessUnitScheduleDTO: this.domain.currentSelectedRecord,
            businessUnit: this.userData.businessUnit,
            isClassUpdated: true
        }
        params.tmBusinessUnitScheduleDTO.RStatus = "A";

        this.saveUpdateClassScheduling( params )
            .then( data => {
                $log.info( 'saveUpdateClassScheduling: ', data );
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
        this.$state.go('app.trainingmanagement.tmpersonnelmaster.tmclass');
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

    saveUpdateClassScheduling(params) {
        return this.dataService.saveUpdateClassScheduling(params).then(result => result.data);
    }
}

export default TmPersonnelMasterController;
