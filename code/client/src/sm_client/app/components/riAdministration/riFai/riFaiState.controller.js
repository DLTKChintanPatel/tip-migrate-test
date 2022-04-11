
// LINT_TAG 2F8E1A52BDFB7BE4F5AB20C2EBF8D9DFF81EA3E41F5DF4ECD62E9F5166313E62
'use strict';
import RiFaiController from './riFai.controller';

//This controller is used by the shopFloorExecution directive.  It just passes the name to shopFloorExecutionController
//Place any required functionality for shopFloorExecution state in shopFloorExecutionController, not here.
class RiFaiStateController extends RiFaiController {
    constructor ( dataService, rifaidomain, riFaiService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super( 'fai', dataService, rifaidomain, riFaiService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService );
        this.scope = $scope;
        this.activate();
    }
    activate () {
        super.activate();
    }
}

export default RiFaiStateController;