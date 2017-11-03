'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class SupplierManagementController extends ComponentController{
    constructor(name, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout){
        super(name, dataService, $state, $q, $scope);
        this.domain = suppliermanagementdomain;        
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
            $log.info("suppliermanagement tip:logout");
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
}

export default SupplierManagementController;

