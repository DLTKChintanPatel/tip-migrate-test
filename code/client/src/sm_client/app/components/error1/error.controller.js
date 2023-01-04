'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
const REST = new WeakMap();

class ErrorController extends ComponentController {
	constructor($stateParams,dataService,$state,$q,$scope){
        super('error', dataService, $state, $q, $scope);
		REST.set(this, dataService); 
		this.dataService = dataService;
		this.name = 'error';
        this.error = $stateParams.data;
		super.activate();
		this.vari = REST.get(this).returnLanguage();
		var self = this;
        $scope.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        });
		// console.log(this.vari);
		$scope.$on('tip:logout', (event) => {
            $log.info("errorState tip:logout");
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


export default ErrorController;
