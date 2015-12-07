'use strict';
import $log from 'hlog';

class TraceableConfigurationController {
    constructor($state, $log){
        this.$state = $state;;
        this.$log = $log;

        this.name = 'traceableConfiguration';

        $log.debug(this.name, $state.current);
        if($state.current.name === "app.traceableconfiguration"){
            $state.go("app.traceableconfiguration.tclist");
        }
    }
}


export default TraceableConfigurationController;
