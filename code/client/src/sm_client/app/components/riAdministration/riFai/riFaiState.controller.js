// LINT_TAG CAFFAF7165503172E0E6E9926E60351DCABE0D611DA6AFCBA5504769071809A3
'use strict';
import RiFaiController from './riFai.controller';

//This controller is used by the shopFloorExecution directive.  It just passes the name to shopFloorExecutionController
//Place any required functionality for shopFloorExecution state in shopFloorExecutionController, not here.
class RiFaiStateController extends RiFaiController {
    constructor ( dataService, rifaidomain, riFaiService, $state, $stateParams, $q, $scope, $timeout ) {
        super( 'fai', dataService, rifaidomain, riFaiService, $state, $stateParams, $q, $scope, $timeout );
        this.scope = $scope;
        this.activate();
    }
    activate () {
        super.activate();
    }
}

export default RiFaiStateController;