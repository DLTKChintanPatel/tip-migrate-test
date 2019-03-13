// LINT_TAG 856A82751DA7EDCEEBB5DB8E6BF37BD432C1E2D493D59FCC841B75FAF035DAFD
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
