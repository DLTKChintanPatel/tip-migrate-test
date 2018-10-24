// LINT_TAG 274337753992BFEBF5FE35A162B106AD71ECE37F60651867F8679FB3D62D1595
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