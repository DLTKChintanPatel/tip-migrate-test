// LINT_TAG 6DC7AA5BD131F485564A33463F6EE25A3F9EB07DA76EC849DEBFE170A1074F11
'use strict';
import $log from 'hlog';
import ApprovalGroupController from './assetStatus.controller';

class AssetStatusStateController extends ApprovalGroupController{
      constructor(dataService, approvalgroupdomain, approvalgroupservice, $state, $stateParams, $q, $scope, $timeout){
        super('approvalgroup', dataService, approvalgroupdomain, approvalgroupservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default AssetStatusStateController;