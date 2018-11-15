// LINT_TAG 6F30E5983210EEA95D8C928295CAA54CC8AEEDAC88FF75913346B117C307A425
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