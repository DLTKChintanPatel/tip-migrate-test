'use strict';
import $log from 'hlog';
const REST = new WeakMap();

class ErrorController {
	constructor($stateParams,dataService){
		REST.set(this, dataService); 
		this.name = 'error';
        this.error = $stateParams.data;
		this.vari = REST.get(this).returnLanguage();
		// console.log(this.vari);
	}
}


export default ErrorController;
