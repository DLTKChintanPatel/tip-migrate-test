// LINT_TAG 3BBB52D54DD9BD30E5CB504238ABDD73BC6FA9F8727DBD705A367B9263A8B41B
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