// LINT_TAG 4516B633FF855AF9FBDCA80E34987CF60F3550693871C9684F5BC49F8D0B563C
'use strict';
import $log from 'hlog';
import ApprovalGroupController from './ApprovalGroup.controller';

class ApprovalGroupStateController extends ApprovalGroupController{
      constructor(dataService, approvalgroupdomain, approvalgroupservice, $state, $stateParams, $q, $scope, $timeout){
        super('approvalgroup', dataService, approvalgroupdomain, approvalgroupservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default ApprovalGroupStateController;