// LINT_TAG D0E4097741AD0F9D07550B0BD9E30C294788F257B265985E3EB77DC96C0D48D2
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