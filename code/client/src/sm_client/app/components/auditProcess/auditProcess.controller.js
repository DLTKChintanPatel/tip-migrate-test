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
    //Set the header information using jQuery. 
    setHeaderInfo(auditType, auditStatus, amSn, businessUnit) {
        $("#headerAuditType").text(auditType);
        $("#headerStatus").text(auditStatus);
        $("#headerSequence").text(amSn);
        $("#headerBusinessUnit").text(businessUnit);
    }
    navigateToIdentification(params) {
        this.$state.go('app.auditprocess.auditidentification', params);
    }
}

export default AuditProcessController;

