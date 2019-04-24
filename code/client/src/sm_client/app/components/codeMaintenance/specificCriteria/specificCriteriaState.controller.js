// LINT_TAG EBA41A59F8FF765956C7F131F3C6F8CD732F173A795C68F2348C3178377E8A1F
'use strict';
import $log from 'hlog';
import SpecificCriteriaController from './specificCriteria.controller';

//This controller is used by the specificCriteria directive.  It just passes the name to specificCriteriaController
//Place any required functionality for specificCriteria state in documentViewerController, not here. 
class SpecificCriteriaStateController extends SpecificCriteriaController{
      constructor(dataService, specificcriteriadomain, specificcriteriaservice, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService){
        super('specificcriteria', dataService, specificcriteriadomain, specificcriteriaservice, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default SpecificCriteriaStateController;