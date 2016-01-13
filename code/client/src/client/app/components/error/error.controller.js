'use strict';
import $log from 'hlog';

class ErrorController {
	constructor($stateParams){
		this.name = 'error';
        this.error = $stateParams.data;
	}
}


export default ErrorController;
