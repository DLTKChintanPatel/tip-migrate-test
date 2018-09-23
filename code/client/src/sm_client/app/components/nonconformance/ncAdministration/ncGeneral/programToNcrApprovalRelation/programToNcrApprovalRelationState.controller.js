// LINT_TAG 3DB07193F5B248F3E4AE4383BD798929132172053FF5532B647DED593FBB175A
'use strict';
import $log from 'hlog';
import ProgramToNcrApprovalRelationController from './programToNcrApprovalRelation.controller';

class ProgramToNcrApprovalRelationStateController extends ProgramToNcrApprovalRelationController{
      constructor(dataService, programtoncrapprovalrelationdomain,programtoncrapprovalrelationservice, $state, $stateParams, $q, $scope, $timeout){
        super('programToNcrApprovalRelation', dataService, programtoncrapprovalrelationdomain,programtoncrapprovalrelationservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default ProgramToNcrApprovalRelationStateController;