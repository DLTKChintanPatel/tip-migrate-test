// LINT_TAG F7972EF13D6D286E25DEB4EDBA2F20BF12EB7C3FD7202F01EB5A09C9BAF061F7
'use strict';
import $log from 'hlog';
import DMDepartmentToApprovalRelationController from './dmDepartmentToApprovalRelation.controller';

class DMDepartmentToApprovalRelationStateController extends DMDepartmentToApprovalRelationController{
      constructor(dmDepartmentToApprovalRelationService, dataService, $state, dmDepartmentToApprovalRelationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('dmDepartmentToApprovalRelation', dmDepartmentToApprovalRelationService, dataService, $state, dmDepartmentToApprovalRelationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default DMDepartmentToApprovalRelationStateController;