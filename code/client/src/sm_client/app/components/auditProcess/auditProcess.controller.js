'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class AuditProcessController extends ComponentController{
   // constructor(dataService, $state, $stateParams, $q, name='MainTrace'){
      constructor (name, dataService, $state, $stateParams, $q,  $scope){
        super(name, dataService, $state, $q, $scope);
        // this.traceConfig = traceConfig;
        this.$stateParams = $stateParams;
    }   
}

export default AuditProcessController;
