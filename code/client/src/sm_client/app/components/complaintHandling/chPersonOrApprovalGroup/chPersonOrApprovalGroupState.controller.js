// LINT_TAG 59359BC3C06C190DC70075A71C488C99339DD15C3020FB9550E933E95FBFCDD3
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