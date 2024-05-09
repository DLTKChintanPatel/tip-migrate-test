'use strict';
import $log from 'src/client/hiram-logger.js';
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
	}
}


export default ErrorController;
