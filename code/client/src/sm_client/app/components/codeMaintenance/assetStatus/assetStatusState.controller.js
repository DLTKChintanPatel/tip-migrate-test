// LINT_TAG DDE23C3EF92409D6EA8DA09E5E9A7A8468B7A2B7CD7FDBFE7032F075EF55742B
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