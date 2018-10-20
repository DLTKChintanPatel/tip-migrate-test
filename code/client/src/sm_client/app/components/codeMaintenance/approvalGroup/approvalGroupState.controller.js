// LINT_TAG 78CB367A990661F42AEE43A0F208CBB8466F728FC2F9D2DA9834FF384CC029E0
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