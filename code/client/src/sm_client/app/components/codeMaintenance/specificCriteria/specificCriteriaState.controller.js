'use strict';
import $log from 'hlog';
import SpecificCriteriaController from './specificCriteria.controller';

//This controller is used by the specificCriteria directive.  It just passes the name to specificCriteriaController
//Place any required functionality for specificCriteria state in documentViewerController, not here. 
class SpecificCriteriaStateController extends SpecificCriteriaController{
      constructor(dataService, specificcriteriadomain, specificcriteriaservice, $state, $stateParams, $q, $scope, $timeout){
        super('specificcriteria', dataService, specificcriteriadomain, specificcriteriaservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default SpecificCriteriaStateController;