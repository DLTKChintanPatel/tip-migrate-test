'use strict';
import $log from 'hlog';
import RiDefaultCriteriaController from './riDefaultCriteria.controller';

//This controller is used by the riDefaultCriteria directive.  It just passes the name to riDefaultCriteriaController
//Place any required functionality for riDefaultCriteria state in documentViewerController, not here. 
class RiDefaultCriteriaStateController extends RiDefaultCriteriaController{
      constructor(dataService, ridefaultcriteriadomain, ridefaultcriteriaservice, $state, $stateParams, $q, $scope, $timeout){
        super('ridefaultcriteria', dataService, ridefaultcriteriadomain, ridefaultcriteriaservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default RiDefaultCriteriaStateController;