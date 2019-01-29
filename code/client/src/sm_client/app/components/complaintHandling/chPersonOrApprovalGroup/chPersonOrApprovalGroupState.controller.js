// LINT_TAG 3A024F2E30A67C73DA4961368E935AB58C5AED4FFE970F4FE3A935B368650811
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