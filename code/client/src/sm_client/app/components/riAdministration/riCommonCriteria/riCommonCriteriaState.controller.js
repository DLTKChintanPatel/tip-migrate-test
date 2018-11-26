// LINT_TAG 9ABB9F26022A4BCC879F2F008E5F14464655AFFD4D34A6A926BEC6F90D5E56AD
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