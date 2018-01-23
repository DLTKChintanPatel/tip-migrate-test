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

    /** Convert date object into mm/dd/yyyy format */
    dateToFrmtDate(dateObj) {
        if(dateObj){
            let date = new Date(dateObj);
            let frmtDate = (date.getMonth() + 1) + '/' + date.getDate() + '/' +  date.getFullYear();
            return frmtDate;
        }else{
            return null;
        }
    }

    /** Convert string date into javascript object */
    frmtDateToDate(strDate) {
        let date = new Date(strDate);
        return date;
    }
}

export default AuditProcessController;

