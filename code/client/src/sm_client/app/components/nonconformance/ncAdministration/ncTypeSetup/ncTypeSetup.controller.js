// LINT_TAG 20BB927E1A4D53B2BFD8593217E74B0AC09F238D0FE091CD7444DBB76021F3BB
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

    deleteNcType(){
        this.ncscope.$broadcast('DELETE_NC_TYPE');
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
}

export default NcTypeSetupController;