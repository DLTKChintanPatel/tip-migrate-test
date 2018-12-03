// LINT_TAG 490E96D3427368D7DC46585343DF3B4171C65855D6134AD34ACB68BBF7752D56
'use strict';
import $log from 'hlog';
import DMDepartmentToApprovalRelationController from './dmDepartmentToApprovalRelation.controller';

class DMDepartmentToApprovalRelationStateController extends DMDepartmentToApprovalRelationController{
      constructor(dataService, dmdepartmenttoapprovalrelationdomain,dmdepartmenttoapprovalrelationservice, $state, $stateParams, $q, $scope, $timeout){
        super('dmDepartmentToApprovalRelation', dataService, dmdepartmenttoapprovalrelationdomain,dmdepartmenttoapprovalrelationservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default DMDepartmentToApprovalRelationStateController;