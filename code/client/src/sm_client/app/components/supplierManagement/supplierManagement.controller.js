// LINT_TAG 92C3DBD077B9A2EAEF8024F1D9794FAFAE042CF1CB32EC64E105C9A9CA453235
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
        let self = this;
        $scope.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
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

