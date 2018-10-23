// LINT_TAG 9EA2EEDA7B99794B434F212EF0AA156846BE443ABE897317B5B9271927EF95C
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