// LINT_TAG 1E6527CAAF22FFF794460D9243ADC7FABC7B22B725721554F55712CF6E0ED59F
'use strict';
import $log from 'hlog';
import RiCommonCriteriaController from './riCommonCriteria.controller';

//This controller is used by the riCommonCriteria directive.  It just passes the name to riCommonCriteriaController
//Place any required functionality for riCommonCriteria state in documentViewerController, not here. 
class RiCommonCriteriaStateController extends RiCommonCriteriaController{
      constructor(dataService, ricommoncriteriadomain, ricommoncriteriaservice, $state, $stateParams, $q, $scope, $timeout){
        super('ricommoncriteria', dataService, ricommoncriteriadomain, ricommoncriteriaservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default RiCommonCriteriaStateController;