// LINT_TAG BACE64F5EA5AFB87D269BA4D9E80A43A97002C6E9D3FFAA603CF19D069843073
'use strict';
import ChPersonOrApprovalGroupController from './chPersonOrApprovalGroup.controller';

class ChPersonOrApprovalGroupStateController extends ChPersonOrApprovalGroupController {
	constructor ( chPersonOrApprovalGroupService, dataService, $state, chPersonOrApprovalGroupDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService ) {
        super( 'chPersonOrApprovalGroup', dataService, chPersonOrApprovalGroupDomain, chPersonOrApprovalGroupService, $state, $stateParams, $q, $scope, messageDialogBoxService );
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}


export default ChPersonOrApprovalGroupStateController;