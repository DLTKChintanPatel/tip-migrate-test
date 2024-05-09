'use strict';
import $log from '../../../hiram-logger.js';
import ComponentController from '../components.controller';

class TraceableConfigurationController extends ComponentController{
   // constructor(dataService, $state, $stateParams, $q, name='MainTrace'){
      constructor (name, dataService, $state, $stateParams, $q, traceConfig, $scope){
        super(name, dataService, $state, $q, $scope);
        this.traceConfig = traceConfig;
        this.$stateParams = $stateParams;
        
        this.user = this.dataService.getUser();
        this.userData = this.user.getUserData();
    }
}


export default TraceableConfigurationController;
