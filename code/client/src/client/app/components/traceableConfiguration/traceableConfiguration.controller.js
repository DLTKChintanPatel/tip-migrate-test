'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class TraceableConfigurationController extends ComponentController{
   // constructor(dataService, $state, $stateParams, $q, name='MainTrace'){
      constructor (name, dataService, $state, $stateParams, $q, traceConfig){
        super(name, dataService, $state, $q);
        this.traceConfig = traceConfig;
        this.$stateParams = $stateParams;
    }
}


export default TraceableConfigurationController;
