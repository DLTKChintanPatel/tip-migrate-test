'use strict';
import $log from 'hlog';

class ErrorController {
	constructor($stateParams){
		this.name = 'error';
        this.error = $stateParams.data.statusText;
	}
}


export default ErrorController;
