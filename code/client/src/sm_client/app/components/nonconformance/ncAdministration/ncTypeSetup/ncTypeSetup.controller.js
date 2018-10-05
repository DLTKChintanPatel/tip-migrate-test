// LINT_TAG F4773F589308037AABFDD0A312F9FD7359D3DED551591039398D4FFA699736C0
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

        //this.getNcProcessReportTypeList();
    }

    // save data
    saveData(){
        this.ncscope.$broadcast('SAVE_DATA');
    }

    cancelData(){
        this.domain.resetNcType();
        this.ncscope.$broadcast('CANCEL_DATA');
    }

    createNewNcType(){
        this.domain.setDefaults();
        this.ncscope.$broadcast('CREATE_NC_TYPE');
    }

    deleteRecord(){
        this.warningYesNoMessage = this.vari[0].DELETE_RECORD
        angular.element( "#warningMessYesNo" ).modal( "show" );
        this.clickWarningYes = this.deleteNcType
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
                else{
                    this.warningMessage = data.data.message;
                }
                this.angular("#warningMess").modal("show");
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
        this.domain.ncType = record;
        this.domain.ncTypeOriginal = angular.copy(this.domain.ncType);
        this.domain.originalNcType = angular.copy(this.domain.ncType);
        this.ncscope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.originalGridData.length - 1 ) ) ? true : false;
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
                    angular.element( "#warningMess" ).modal( "show" );
                }
                else{
                    this.domain.processReportList = data.data.processReportList ? data.data.processReportList :  [];
                }
            });
        }
    }

    isNcTypeModuleViewOnly(){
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
}

export default NcTypeSetupController;