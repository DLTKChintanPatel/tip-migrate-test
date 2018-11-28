// LINT_TAG 64765F17604C71E4F2F9F296114617841B48BCDF4F2643C3CEFA19C2221FCA74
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