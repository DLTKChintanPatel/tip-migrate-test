'use strict';
import $log from 'hlog';

class HeaderController {
    constructor($log){
	    this.name = 'header';
	    $log.debug(this.name);
	}
}


export default HeaderController;
