'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class SourceInspectionController extends ComponentController{
    constructor(name, dataService, sourceinspectiondomain, $state, $stateParams, $q, $scope, $timeout){
        super(name, dataService, $state, $q, $scope);
        this.domain = sourceinspectiondomain;
        this.siscope = $scope;
        this.Scope = $scope.vm;
       // this.siInspection = siInspection;        
        this.$stateParams = $stateParams;
        // this.labels = this.dataService.returnLanguage()[0];
        this.dataService = dataService;   
        this.vari = this.dataService.returnLanguage(); 
        if (!this.vari){
            this.initLanguage($timeout);
        }
        this.createFlag = false;
        this.deleteFlag = false;
        this.saveFlag = false;
        this.cancelFlag = false;
        this.createHide = false;
        this.deleteHide = false;
        this.saveHide = false;
        this.cancelHide = false;         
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
        thisScope.risn = rowData.risn;
        thisScope.businessUnit = rowData.businessUnit
    }
    navigateToIdentification(params) {
       // this.$state.go('app.auditprocess.auditidentification', params);
    }

    
    allowFirst() {
        let result = (this.domain.currentSiRecordIndex > 0 ? true : false);
        return result;
    }

    allowPrev() {
        let result = (this.domain.currentSiRecordIndex > 0 ? true : false);
        return result;
    }

    allowNext() {
        let result = false;
        if ( this.domain.currentGridResults ) {
            result =  (this.domain.currentSiRecordIndex < (this.domain.currentGridResults.length - 1) ? true : false);
        } 
        return result;
    }

    allowLast() {
        let result = false;
        if ( this.domain.currentGridResults ) {
            result =  (this.domain.currentSiRecordIndex < (this.domain.currentGridResults.length - 1) ? true : false);
        } 
        return result;
    }

    prevRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentSiRecordIndex > 0) {
            //this.unlockNc();
            this.domain.currentSiRecordIndex--;
            this.setRecord(this.domain.currentGridResults[this.domain.currentSiRecordIndex], this.Scope);
            this.scope.$broadcast('SI_RECORD_CHANGED');
        }
    }

    nextRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentSiRecordIndex < this.domain.currentGridResults.length - 1) {
            //this.unlockNc();
            this.domain.currentSiRecordIndex++;
            this.setRecord(this.domain.currentGridResults[this.domain.currentSiRecordIndex], this.Scope);
            this.scope.$broadcast('SI_RECORD_CHANGED');
        }

    }

    firstRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            //this.unlockNc();
            this.domain.currentSiRecordIndex = 0;
            this.setRecord(this.domain.currentGridResults[this.domain.currentSiRecordIndex], this.Scope);
            this.scope.$broadcast('SI_RECORD_CHANGED');;
        }

    }

    lastRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            //this.unlockNc();
            this.domain.currentSiRecordIndex = this.domain.currentGridResults.length - 1;
            this.setRecord(this.domain.currentGridResults[this.domain.currentSiRecordIndex], this.Scope);
            this.scope.$broadcast('SI_RECORD_CHANGED');
        }
    }

    hideCreate() {
        return this.createHide;
    }
    hideDelete() {
        return this.deleteHide;
    }
    hideSave() {
        return this.saveHide;
    }
    hideCancel() {
        return this.cancelHide;
    }

    canCreate() {
        var result = (this.createFlag ? true : false);
        return result;
    }
    setCanCreate(val) {
        this.createFlag = val;
    }
    canDelete() {
        var result = (this.deleteFlag ? true : false);
        return result;
    }
    setCanDelete(val) {
        this.deleteFlag = val;
    }
    canSave() {
        var result = (this.saveFlag ? true : false);
        return result;
    }
    setCanSave(val) {
        this.saveFlag = val;
    }
    canCancel() {
        var result = (this.cancelFlag ? true : false);
        return result;
    }
    setCanCancel(val) {
        this.cancelFlag = val;
    }

    setRecord(record, scope) {

        let defer = this.getSiIdentificationData(record, true);
        defer.then(data => {
            $log.info('Received Selected Row Data: ', data);
            if (!data.message || data.messageType === 'INFO') {
                this.domain.setDomainData(data);
                this.siResultData = data;
                //this.changeSelectedRow();
                this.domain.setResultData(this.siResultData);
                this.setHeaderInfo(record, scope);
                this.domain.setSelectedListRow(record);
                this.scope.$broadcast('SI_RECORD_CHANGED');
            }
        });
    }

    
    getSiIdentificationData(params, lockRecord){
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "risn": params.risn,
            "supplier": params.supplier,
            "businessUnit": userData.businessUnit,
            "masterBusinessUnit": userData.masterBusinessUnit,
            "lotQty": params.lotQty,
            "whoModified":userData.loginId,
            "poNumber": params.poNumber,
            "poLine": params.lineNumber,
            "partNumber": params.partNumber,
            "manufacturer": params.manufacturer,
            "inspStatus": params.inspStatus,
            "allowRiUseCriteriaStatus": userData.consolidatedSecurityGroup.allowRiUseCriteriaStatus,
            "securityGroups": userData.securityGroups,
            "lockRecord": lockRecord 
        }
        
        return this.dataService.getSiIdentiData(request).then(result => result.data);    
    }

    
    downloadReport(){
        if(this.validateRequestData()){
            let form = this.constructDownloadForm();
            form.submit();
            document.body.removeChild(form);
        }
        return;
    }

    validateRequestData() {
        let isValid = true;
        //Todo
        if(!this.risn){
            $log.info("Select Source Inspection before continue.");
            isValid= false
            // this.warningMessage = "Select Source Inspection before continue."
            // angular.element('#warningMess').modal('show');
        }
        return isValid;
    }

    constructDownloadForm() {
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + 'si/getReport';
        var form = document.createElement("form");
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        this.addFieldsToDownloadForm(form);

        document.body.appendChild(form);

        return form;
    }

    addFieldsToDownloadForm(form) {
        let params = this.prepParamsForReport();
        
        Object.keys(params).forEach(function (key) {
            var value = params[key];

            var hiddenField = document.createElement("input");
            hiddenField.setAttribute("type", "hidden");
            hiddenField.setAttribute("name", key);
            hiddenField.setAttribute("value", value);
            
            form.appendChild(hiddenField);
        });
    }

    prepParamsForReport(){
        let params = {};
        params.risn = this.risn;
        params.businessUnit = this.businessUnit;
        return params;
    }

}

export default SourceInspectionController;

