// LINT_TAG 2D4ED917CBC4002AB576DEC4B1F46EACE5A95B981416C120AB3C1B2823516B83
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