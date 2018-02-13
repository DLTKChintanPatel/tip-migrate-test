'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class SourceInspectionController extends ComponentController{
    constructor(name, dataService, sourceinspectiondomain, $state, $stateParams, $q, $scope, $timeout){
        super(name, dataService, $state, $q, $scope);
        this.domain = sourceinspectiondomain;
        this.Scope = $scope.vm;
       // this.siInspection = siInspection;        
        this.$stateParams = $stateParams;
        // this.labels = this.dataService.returnLanguage()[0];
        this.dataService = dataService;   
        this.vari = this.dataService.returnLanguage(); 
        if (!this.vari){
            this.initLanguage($timeout);
        }         
        this.userData = this.dataService.getUser().getUserData();
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });      
        
        $scope.$on('tip:logout', (event) => {
            $log.info("sourceinspection tip:logout");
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
    //Set the header information. 
    setHeaderInfo(rowData, thisScope) {
        thisScope.receiverNum = rowData.receiverNum;
        thisScope.inspStatus = rowData.inspStatus;
        thisScope.whoResp = rowData.whoResp;
        thisScope.whoModified = rowData.whoModified;
        thisScope.lotQty = rowData.lotQty;
    }
    navigateToIdentification(params) {
       // this.$state.go('app.auditprocess.auditidentification', params);
    }

    
    allowFirst() {
        let result = (this.domain.currentRecordIndex > 0 ? true : false);
        return result;
    }

    allowPrev() {
        let result = (this.domain.currentRecordIndex > 0 ? true : false);
        return result;
    }

    allowNext() {
        let result = false;
        if ( this.domain.currentGridResults ) {
            result =  (this.domain.currentRecordIndex < (this.domain.currentGridResults.length - 1) ? true : false);
        } 
        return result;
    }

    allowLast() {
        let result = false;
        if ( this.domain.currentGridResults ) {
            result =  (this.domain.currentRecordIndex < (this.domain.currentGridResults.length - 1) ? true : false);
        } 
        return result;
    }

    prevRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.unlockNc();
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex], this.Scope);
            this.scope.$broadcast('NC_RECORD_CHANGED');
        }
    }

    nextRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1) {
            this.unlockNc();
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex], this.Scope);
            this.scope.$broadcast('NC_RECORD_CHANGED');
        }

    }

    firstRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.unlockNc();
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex], this.Scope);
            this.scope.$broadcast('NC_RECORD_CHANGED');;
        }

    }

    lastRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.unlockNc();
            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex], this.Scope);
            this.scope.$broadcast('NC_RECORD_CHANGED');
        }
    }

    hideCreate() {
        return false;
    }
    hideDelete() {
        return false;
    }
    hideSave() {
        return false;
    }
    hideCancel() {
        return false;
    }

    canCreate() {
        return false;
    }
    canDelete() {
        return false;
    }
    canSave() {
        return false;
    }
    canCancel() {
        return false;
    }

    setRecord(record, scope) {
        this.setHeaderInfo(record, scope);
        this.domain.setSelectedListRow(record);
    }
}

export default SourceInspectionController;

