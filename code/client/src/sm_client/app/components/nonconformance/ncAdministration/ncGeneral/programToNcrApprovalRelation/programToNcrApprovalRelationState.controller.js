// LINT_TAG CFE87AD1EFCF8B90CCB15BEBCB3CA7BAAFB4CE3B612A4556AC771EB9AD077553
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