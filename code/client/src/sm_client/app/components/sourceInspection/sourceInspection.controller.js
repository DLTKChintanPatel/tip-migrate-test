'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class SourceInspectionController extends ComponentController{
    constructor(name, dataService, sourceinspectiondomain, $state, $stateParams, $q, $scope){
        super(name, dataService, $state, $q, $scope);
        this.domain = sourceinspectiondomain;        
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
    setHeaderInfo(sourceType, sourceStatus, amSn, businessUnit) {
        $("#headerAuditType").text(sourceType);
        $("#headerStatus").text(sourceStatus);
        $("#headerSequence").text(amSn);
        $("#headerBusinessUnit").text(businessUnit);
    }
    navigateToIdentification(params) {
       // this.$state.go('app.auditprocess.auditidentification', params);
    }
}

export default SourceInspectionController;

