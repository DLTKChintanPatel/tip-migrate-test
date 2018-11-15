// LINT_TAG B01486FA8BF3F5CDC91F01320109CAE120B15470A61D464881C189293554D4F5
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