'use strict';
import $log from 'hlog';

class TraceableConfigurationController {
	constructor($state){
	    this.name = 'traceableConfiguration';
	    $state.go("traceableconfiguration.tclist")
	}
}


export default TraceableConfigurationController;
