// LINT_TAG AFF5F26CABA9FE8BEC2BBFEA33B2C8DB8FAE94AF2B6314ABD5DEEDAC9FB6AB43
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