// LINT_TAG 6776BE60A0FD3F2A7E167906F95A388E802E6F388CE7B4E6BE5249D892FF76A7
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