// LINT_TAG B96AD16C74615C5A96BBC76284876847DADAD40EFA2C21B08651901D2681E3EE
'use strict';
import $log from 'hlog';
import SnParamsController from './snParams.controller';

class SnParamsStateController extends SnParamsController{
      constructor(dataService, snparamsdomain, snparamsservice, $state, $stateParams, $q, $scope){
        super('viewDpmResults', dataService, snparamsdomain, snparamsservice, $state, $stateParams, $q, $scope);
        this.scope = $scope;
        this.activate();
    }   
    
    activate() {
        super.activate();        
    }    
}

export default SnParamsStateController;
