'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class TraceableConfigurationController extends ComponentController{
   // constructor(dataService, $state, $stateParams, $q, name='MainTrace'){
      constructor (name, dataService, $state, $stateParams, $q, traceConfig, $scope){
        super(name, dataService, $state, $q, $scope);
        this.traceConfig = traceConfig;
        this.$stateParams = $stateParams;
        super.activate();
    }
}


export default TraceableConfigurationController;
