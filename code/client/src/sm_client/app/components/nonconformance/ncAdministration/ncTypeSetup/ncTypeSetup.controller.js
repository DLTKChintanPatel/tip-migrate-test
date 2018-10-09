// LINT_TAG 682DB92256F9BA7C9D6707D6D18ECF0967189896332359555030D767AD4108E
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../components.controller';
import GridController from '../../../grid/grid.controller';

class NcTypeSetupController extends ComponentController {
    constructor ( name, dataService, nctypesetupdomain, nctypesetupservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = nctypesetupdomain;
        this.nctypesetupservice = nctypesetupservice;
        this.dataService = dataService;
        this.ncscope = $scope;
        this.Scope = $scope.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        
        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        $scope.$on( 'tip:logout', () => {
            $log.info( "ncCauseCorrective tip:logout" );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );
        
        // $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
        //     self.loadData();
        // } );
        // $scope.$on( 'SAVE_DATA', function ( event, arg ) {
        //     self.addCustomElement();
        // } );
        // $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
        //     self.cancelChanges();
        // } );
        // $scope.$on( 'CREATE_SEGMENT', function ( event, arg ) {
        //     self.initNew();
        // } );
        // $scope.$on( 'DELETE_SEGMENT', function ( event, arg ) {
        //     self.deleteCustomElement();
        // } );

        this.getNcProcessReportTypeList();
    }

    // save data
    saveData(){
        let params = this.domain.getSaveNcTypeReqDto();
        this.dataService.saveOrUpdateNcType(params).then(data =>{
            if(data.data.message){
                this.warningMessage = data.data.message;
                angular.element("#parentWarningMess").modal("show")
            }
            else{
                if(data.data.ncType){
                    this.domain.saveNcTypeCallback( data.data.ncType );
                }
            }
        })
    }

    cancelData(){
        this.domain.resetNcType();
        this.ncscope.$broadcast('CANCEL_DATA');
    }

    createNewNcType(){
        this.domain.setDefaults(this.userData);
        this.dataModified();
        this.$state.go( 'app.nctypesetup.nctypesetupactivation.general', {}, { "reload": 'app.nctypesetup.nctypesetupactivation.general' });
    }

    deleteRecord(){
        if(this.domain.ncType && this.domain.ncType.ncTypePk > 0){
            this.warningYesNoMessage = this.vari[0].DELETE_RECORD
            angular.element( "#warningMessYesNo" ).modal( "show" );
            this.clickWarningYes = this.deleteNcType
        }
    }

    deleteNcType(){
        // this.ncscope.$broadcast('DELETE_NC_TYPE');
        let params ={
            businessUnit:   this.domain.ncType.businessUnit,
            typeCode:       this.domain.ncType.typeCode,
        }
        this.dataService.deleteNcType(params).then(data =>{
            if(data.data.message){
                if(data.data.message == "NC_TYPE_NOT_FOUND"){
                    this.warningMessage = this.vari[0][data.data.message]
                }
                else if(data.data.message.includes("NC_TYPE:")){
                    this.warningMessage = this.vari[0].NC_TYPE_IS_CHILD_DOC_TYPE
                    this.warningMessage = this.warningMessage.replace( "%1%", data.data.message );
                    this.warningMessage = this.warningMessage.replace( "NC_TYPE:", "" );
                }
                else{
                    this.warningMessage = data.data.message;
                }
                angular.element("#parentWarningMess").modal("show");
            }
            else{
                if ( this.domain.ncTypeListGridData && this.domain.ncTypeListGridData.length > 0 ) {
                    let rowIndex = this.domain.ncTypeListGridData.indexOf( this.domain.ncType );
                    if ( rowIndex > -1 ) {
                        this.domain.ncTypeListGridData.splice( rowIndex, 1 );
                    }
                    this.domain.ncType = null;
                    this.$state.go( 'app.nctypesetup.nctypesetupnctypelist', {}, { "reload": 'app.nctypesetup.nctypesetupnctypelist' });
                }
            }
        })
    }

    prevRecord() {
        if (this.domain.ncTypeListGridData && this.domain.ncTypeListGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.ncTypeListGridData[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.ncTypeListGridData && this.domain.ncTypeListGridData.length > 1 && this.domain.currentRecordIndex < this.domain.ncTypeListGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.ncTypeListGridData[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.ncTypeListGridData && this.domain.ncTypeListGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.ncTypeListGridData[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.ncTypeListGridData && this.domain.ncTypeListGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.ncTypeListGridData.length - 1;
            this.setRecord(this.domain.ncTypeListGridData[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.ncType = record;
        this.domain.ncTypeOriginal = angular.copy(this.domain.ncType);
        this.domain.originalNcType = angular.copy(this.domain.ncType);
        this.ncscope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.ncTypeListGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.ncTypeListGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.ncTypeListGridData.length - 1 ) ) ? true : false;
    }

    dataModified() {
        this.domain.saveDataDisable = false;
    }

    getNcProcessReportTypeList(){
        if(this.domain.ncType && this.domain.ncType.typeCode){
            let params = {
                businessUnit: this.domain.ncType.businessUnit
            }
            this.dataService.getNcProcessReportTypeRecordsList(params).then(data =>{
                if(data.data.message){
                    this.warningMessage = data.data.message;
                    angular.element( "#parentWarningMess" ).modal( "show" );
                }
                else{
                    this.domain.processReportList = data.data.processReportList ? data.data.processReportList :  [];
                }
            });
        }
    }

    isNcTypeModuleViewOnly(){
        if(this.domain.ncType.ncTypePk != 0 && this.domain.saveDataDisable == true){
            if(this.domain.accessType != "E" || this.domain.ncType.businessUnit != this.userData.businessUnit){
                this.domain.screenIsViewOnly = true;
                this.domain.createNewDisable = true;
                this.domain.deleteDisable = true;
                this.domain.saveDataDisable = true;
                return true;
            }
            else{
                this.domain.createNewDisable = false;
                this.domain.deleteDisable = false;
                this.domain.saveDataDisable = true;
                this.domain.screenIsViewOnly = false;
                return false;
            }
        }
        else{
            this.domain.screenIsViewOnly = false;
            return false;
        }
    }
}

export default NcTypeSetupController;