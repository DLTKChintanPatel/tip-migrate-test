'use strict';
import $log from 'src/client/hiram-logger.js';
const REST = new WeakMap();

class ErrorController {
	constructor($stateParams,dataService,$scope){
		REST.set(this, dataService); 
		this.dataService = dataService;
		this.name = 'error';
        this.error = $stateParams.data;
		this.vari = REST.get(this).returnLanguage();
		var self = this;
        $scope.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        });
		// console.log(this.vari);
	}
}


export default ErrorController;
