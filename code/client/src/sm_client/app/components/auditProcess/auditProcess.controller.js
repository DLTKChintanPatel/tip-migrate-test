'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class AuditProcessController extends ComponentController{
    constructor(name, dataService, auditprocessdomain, $state, $stateParams, $q, $scope){
        super(name, dataService, $state, $q, $scope);
        this.domain = auditprocessdomain;        
        // this.$stateParams = $stateParams;
        // this.labels = this.dataService.returnLanguage()[0];
        this.dataService = dataService;   
        this.vari = this.dataService.returnLanguage();        
        this.userData = this.dataService.getUser().getUserData();
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });          
                          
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

