// LINT_TAG 9DE28885CDE3CD6D674979DD27A4FE0FE80AFE8E605C9C2334EE2D04C467F
'use strict';
import $log from 'hlog';
import ApprovalGroupController from './approvalGroup.controller';

class ApprovalGroupStateController extends ApprovalGroupController{
      constructor(dataService, approvalgroupdomain, approvalgroupservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('approvalgroup', dataService, approvalgroupdomain, approvalgroupservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
        this.domain.viewOnly = true;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
        this.domain.saveDataDisable = true;
        this.domain.screenIsViewOnly = true;
        // this.domain.saveDataDisable = true;
        if (this.userData.menuAccessMap.ACfrmGApprGroups330) {
            if (this.userData.menuAccessMap.ACfrmGApprGroups330.accessType == "E") {
                this.domain.viewOnly = false;
                this.domain.createNewDisable = false;
                this.domain.deleteDisable = false;
                this.domain.screenIsViewOnly = false;
            }
        }
    }   
    activate() {      
        super.activate();        
    }    
}

export default ApprovalGroupStateController;
