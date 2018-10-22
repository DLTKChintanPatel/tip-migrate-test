// LINT_TAG 6DA75C99AC43750732F8ABD08E5482DA0C7B7359A30B4B4C9733642DA7285ABF
'use strict';
import $log from 'hlog';
import GlobalProductParametersController from './globalProductParameters.controller';

class GlobalProductParametersStateController extends GlobalProductParametersController{
      constructor(dataService, globalproductparametersdomain,globalproductparametersservice, $state, $stateParams, $q, $scope, $timeout){
        super('globalProductParametersController', dataService, globalproductparametersdomain,globalproductparametersservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default GlobalProductParametersStateController;