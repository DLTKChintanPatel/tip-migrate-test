'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class TraceableConfigurationController extends ComponentController{
    constructor(name, dataService, $state, $stateParams, $q, ipInspection, doSync){
        super(name, dataService, $state, $q);
        this.ipInspection = ipInspection;
        this.$stateParams = $stateParams;
        this.$state = $state;

        $log.info(this.name, $state.current);
        if($state.current.name === "app.traceableconfiguration"){
            $state.go("app.traceableconfiguration.tclist");
        }
    }
}


export default TraceableConfigurationController;
