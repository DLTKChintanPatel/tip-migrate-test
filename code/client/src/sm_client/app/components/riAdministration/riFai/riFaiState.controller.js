
// LINT_TAG CEC94E2ACB184DB6841A3207074BD3BBB4F7F1A289D117EE412D189D905E6C54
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