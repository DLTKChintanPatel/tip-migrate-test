'use strict';
import $log from 'hlog';

class ClosureController {
    constructor($log){
	    this.name = 'closure';
	    $log.debug(this.name);
	}
}


export default ClosureController;
