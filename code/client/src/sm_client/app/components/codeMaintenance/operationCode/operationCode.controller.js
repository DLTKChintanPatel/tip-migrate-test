'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class OperationCodeController extends ComponentController{
    constructor(name, dataService, operationcodedomain, operationcodeservice, $state, $stateParams, $q, $scope) {
        super(name, dataService, $state, $q, $scope);
        this.domain = operationcodedomain
        this.opCodeScope = $scope;
        this.Scope = $scope.vm;
        this.userData = this.dataService.getUser().getUserData();
        // if(!this.userData.menuAccessMap.SFEfrmGOperation828){
        //     this.gridCanEdit = false;
        //     this.warningMessage = "You are not authorized to access operation Codes";
        //     this.$state.go('error', {data: this.warningMessage });
        // } else if(this.userData.menuAccessMap.SFEfrmGOperation828.accessType == "E"){
        //     this.gridCanEdit = true;
        // } else if (this.userData.menuAccessMap.SFEfrmGOperation828.accessType =="V"){
        //     this.gridCanEdit = false;
        // }
         this.vari = this.dataService.returnLanguage();
        // if (!this.vari) {
        //     this.initLanguage($timeout);
        // }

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

    dateToFrmtDate(dateObj) {
        let date = new Date(dateObj);
        var str = "" + (date.getMonth() + 1);
        var pad = "00";
        var month = pad.substring(0, pad.length - str.length) + str;
        str = "" + date.getDate();
        var day = pad.substring(0, pad.length - str.length) + str;
        pad = "0000";
        str = "" + date.getFullYear();
        var year = pad.substring(0, pad.length - str.length) + str;
        let frmtDate = (month + '/' + day + '/' +  year);
        return frmtDate;
    }

        
    setRecord(record, scope){
        this.domain.currentSelectedOperationRecord = record;
        this.opCodeScope.$broadcast('OPERATION_RECORD_CHANGED');
    }

    // Navigation
    prevRecord() {
        if (this.domain.currentOperationCodeGridResults && this.domain.currentOperationCodeGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentOperationCodeGridResults[this.domain.currentRecordIndex], this.Scope);
        }
    }

    nextRecord() {
        if (this.domain.currentOperationCodeGridResults && this.domain.currentOperationCodeGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentOperationCodeGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentOperationCodeGridResults[this.domain.currentRecordIndex], this.Scope);
        }

    }

    firstRecord() {
        if (this.domain.currentOperationCodeGridResults && this.domain.currentOperationCodeGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentOperationCodeGridResults[this.domain.currentRecordIndex], this.Scope);
        }

    }

    lastRecord() {
        if (this.domain.currentOperationCodeGridResults && this.domain.currentOperationCodeGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentOperationCodeGridResults.length - 1;
            this.setRecord(this.domain.currentOperationCodeGridResults[this.domain.currentRecordIndex], this.Scope);
        };
    }

    // save data
    saveData(){
        this.opCodeScope.$broadcast('SAVE_DATA');
    }

    cancelData(){
        this.opCodeScope.$broadcast('CANCEL_DATA');
    }

    createNewOperationCode(){
        this.opCodeScope.$broadcast('CREATE_OPERATION_CODE');
    }


}

export default OperationCodeController;
