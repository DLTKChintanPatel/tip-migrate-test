'use strict';
import $log from 'hlog';
import RiSpecificCriteriaController from './riSpecificCriteria.controller';

//This controller is used by the riSpecificCriteria directive.  It just passes the name to riSpecificCriteriaController
//Place any required functionality for riSpecificCriteria state in documentViewerController, not here. 
class RiSpecificCriteriaStateController extends RiSpecificCriteriaController{
      constructor(dataService, rispecificcriteriadomain, $state, $stateParams, $q, $scope, $timeout){
        super('rispecificcriteria', dataService, rispecificcriteriadomain, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default RiSpecificCriteriaStateController;