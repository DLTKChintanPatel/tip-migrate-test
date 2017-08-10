'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class NonconformanceController extends ComponentController{
    constructor(name, dataService, nonconformancedomain, $state, $stateParams, $q, $scope){
        super(name, dataService, $state, $q, $scope);
        this.domain = nonconformancedomain;        
        // this.$stateParams = $stateParams;
        // this.labels = this.dataService.returnLanguage()[0];
        this.dataService = dataService;   
        this.vari = this.dataService.returnLanguage();        
        
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });          
                          
    }
    // //Set the header information using jQuery. 
    // setHeaderInfo(auditType, auditStatus, amSn, businessUnit) { // need to update the params ::::::::::::::::
    //     $("#headerRevision").text(auditType);
    //     $("#headerStatus").text(auditStatus);
    //     $("#headerRevisedBy").text(amSn);
    //     $("#headerDateRevised").text(businessUnit);
    //     $("#headerAssignedTo").text(auditType);
    //     $("#headerBusinessUnit").text(auditType);
    //     $("#headerGeneratedFrom").text(auditType);
    // }
    
    navigateToIdentification(params) {
        this.$state.go('app.nonconformance.ncidentification', params);
    }
}

export default NonconformanceController;
