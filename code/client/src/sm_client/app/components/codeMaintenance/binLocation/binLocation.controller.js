'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class BinLocationController extends CodeMaintenanceController {
    constructor(binlocationservice, dataService, $state, binlocationdomain, $stateParams, $q, $scope) {
        super('binLocation', dataService, binlocationdomain, $state, $stateParams, $q, $scope);
        this.domain = binlocationdomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.binLocationService = binlocationservice;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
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

    saveData(record){

        let params = {
            isNew: this.domain.newRecord,
            binRecord: record,
        }

        this.dataService.saveUpdateBinLocation( params )
            .then( data => {
                $log.info( 'binLocation: ', data );
                if ( data.data.message ) {
                    if ( data.data.message == "DUPLICATE_BIN_LOCATION" ) {
                        this.warningMessage = this.vari[0].DUPLICATE_BIN_LOCATION;
                        angular.element( '#generalBinLocationWarningModal' ).modal( 'show' );
                    }else{
                        this.warningMessage = data.data.message;
                        angular.element( '#generalBinLocationWarningModal' ).modal( 'show' );
                    }
                } else {
                    this.domain.currentSelectedRecord = data.data.binRecord;
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push( data.data.binRecord );
                        this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                    } else {
                        this.domain.originalGridData[this.domain.currentRecordIndex] = data.data.binRecord;
                    }
                    this.domain.saveCancel();
                    this.segmentScope.$broadcast('SAVE_DATA');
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

    deleteSegment(){

        let params = {
            isNew: false,
            binRecord: record,
        }
        params.binRecord.RStatus = "I";

        this.dataService.saveUpdateBinLocation( params )
            .then( data => {
                $log.info( 'binLocation: ', data );
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element( '#generalBinLocationWarningModal' ).modal( 'show' );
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
        this.$state.go('app.codemaintenance.binlocation.binlocationlist');
    }

    navToQueryTab(){
        this.$state.go('app.codemaintenance.binlocation.binlocationquery');
    }

    navToFormViewTab(){
        this.$state.go('app.codemaintenance.binlocation.binlocationformview');
    }


}

export default BinLocationController;
