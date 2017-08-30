'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class SupplierMasterController extends ComponentController{
    constructor(name, dataService, suppliermasterdomain, $state, $stateParams, $q, $scope){
        super(name, dataService, $state, $q, $scope);
        this.domain = suppliermasterdomain;        
        this.dataService = dataService;   
        this.vari = this.dataService.returnLanguage();        
        this.userData = this.dataService.getUser().getUserData();
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });          
                          
    }
}

export default SupplierMasterController;

