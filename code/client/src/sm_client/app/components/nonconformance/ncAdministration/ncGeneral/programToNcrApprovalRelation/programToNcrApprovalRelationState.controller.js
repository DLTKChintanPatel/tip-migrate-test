// LINT_TAG 490E96D3427368D7DC46585343DF3B4171C65855D6134AD34ACB68BBF7752D56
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