// LINT_TAG 54DC31D6AEBD69974B02164244534826BBEE4F8AB61726B2A10A6560EC2A104F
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