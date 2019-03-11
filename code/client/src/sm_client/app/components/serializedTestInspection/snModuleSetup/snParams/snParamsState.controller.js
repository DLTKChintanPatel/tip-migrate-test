// LINT_TAG 18C0746EE65CF4C7D8376855C886B7DEA18F8EB3EF6BD93D4F5564208E3F006B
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
