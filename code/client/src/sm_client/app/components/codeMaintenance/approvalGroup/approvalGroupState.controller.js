// LINT_TAG 853E997A3A96CE7A70A56752701CB587BB934E6FC6F988E890D9CCEDF0999297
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