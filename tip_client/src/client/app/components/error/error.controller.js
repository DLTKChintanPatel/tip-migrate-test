'use strict';
import $log from '../../../hiram-logger.js';
import ComponentController from '../components.controller';

class ErrorController extends ComponentController {
	constructor($stateParams,dataService,$state,$q,$scope){
		super('error', dataService, $state, $q, $scope);
		this.name = 'error';
        this.error = $stateParams.data;
		super.activate();
	}
}


export default ErrorController;
