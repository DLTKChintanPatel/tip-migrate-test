'use strict';
import $log from 'src/client/hiram-logger.js';
import ComponentController from '../components.controller';

class TraceableConfigurationController extends ComponentController{
   // constructor(dataService, $state, $stateParams, $q, name='MainTrace'){
      constructor (name, dataService, $state, $stateParams, $q, traceConfig, $scope){
        super(name, dataService, $state, $q, $scope);
        $('#tc').addClass('active');
        $('#woList,#nonconformance,#ipInspection,#woStatus').removeClass('active');
        this.traceConfig = traceConfig;
        this.$stateParams = $stateParams;
    }
}


export default TraceableConfigurationController;
