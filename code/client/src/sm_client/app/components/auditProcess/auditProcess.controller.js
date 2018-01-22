'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class AuditProcessController extends ComponentController{
    constructor(name, dataService, auditprocessdomain, $state, $stateParams, $q, $scope, $timeout){
        super(name, dataService, $state, $q, $scope);
        this.domain = auditprocessdomain;        
        this.dataService = dataService;   
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        if (!this.vari){
            this.initLanguage($timeout);
        }  

        let self = this;
        $scope.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        });
        $log.info("this.vari", this.vari);
    }

    setHeaderInfo(rowData, thisScope){
        thisScope.sequenceNumber = rowData.amsn;
        thisScope.auditType = rowData.auditType;
        thisScope.auditStatus = rowData.auditStatus;
        thisScope.businessUnit = rowData.businessUnit;
        thisScope.assignedTo = rowData.assignedTo;
        thisScope.dateAuditDue = rowData.scheduledDate;
    }

    navigateToIdentification(params) {
        this.$state.go('app.auditprocess.auditidentification', params);
    }

    scheduleAudit(){
        angular.element('#AmTypeSelect').modal('show');
        console.log(this.domain.getAuditList());
        console.log(this.domain.getAuditListState());
    }

    prevRecord(){

    }

    nextRecord(){

    }

    firstRecord(){
        if(this.domain.getAuditList()){
            this.domain.setSelectedListRow(this.domain.getAuditList()[0]);
        }
        else{
            
        }

    }

    lastRecord(){

    }
}

export default AuditProcessController;

