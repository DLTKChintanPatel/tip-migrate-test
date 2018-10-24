// LINT_TAG 3F5D5E4DEEC6818D571E9C79F3906E25DF33876FFE5E5A0CFF57B9C695E1BCA8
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