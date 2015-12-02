'use strict';
import $log from 'hlog';

class TraceableConfigurationController {
    constructor($state, $log){
        $log.debug("TraceableConfigurationController");
        this.name = 'traceableConfiguration';
        $state.go("traceableconfiguration.tclist");
    }
}


export default TraceableConfigurationController;
