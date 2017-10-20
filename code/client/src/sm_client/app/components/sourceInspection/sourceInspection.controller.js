'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class SourceInspectionController extends ComponentController{
    constructor(name, dataService, sourceinspectiondomain, $state, $stateParams, $q, $scope, $timeout){
        super(name, dataService, $state, $q, $scope);
        this.domain = sourceinspectiondomain;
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
                          
    }
    //Set the header information using jQuery. 
    setHeaderInfo(rowData) {
        $("#headerSequence").text(rowData.receiverNum);
        $("#headerStatus").text(rowData.inspOrigin);
        $("#headerRevisedBy").text(rowData.whoResp);
        $("#headerInspectionQty").text(rowData.lotQty);
    }
    navigateToIdentification(params) {
       // this.$state.go('app.auditprocess.auditidentification', params);
    }
}

export default SourceInspectionController;

