'use strict';
import $log from 'hlog';

class TraceableConfigurationController {
    constructor($state){
        this.$state = $state;
        this.name = 'traceableConfiguration';

        $log.info(this.name, $state.current);
        if($state.current.name === "app.traceableconfiguration"){
            $state.go("app.traceableconfiguration.tclist");
        }
    }
}


export default TraceableConfigurationController;
