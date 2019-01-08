// LINT_TAG CBF86EB244D78928D8FE162918818A5C048E0DB7AC9E2A1B59BA5131A370A549
'use strict';
import $log from 'hlog';
import RiMasterRelationController from './riMasterRelation.controller';

//This controller is used by the riCommonCriteria directive.  It just passes the name to riCommonCriteriaController
//Place any required functionality for riCommonCriteria state in documentViewerController, not here. 
class RiMasterRelationStateController extends RiMasterRelationController{
      constructor(dataService, rimasterrelationdomain, rimasterrelationservice, $state, $stateParams, $q, $scope, $timeout){
        super('rimasterrelation', dataService, rimasterrelationdomain, rimasterrelationservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default RiMasterRelationStateController;