
// LINT_TAG 749A53E49F24DCF6CDF13E3D12392F8F782CF57C074282AC68D252523B9B9EF4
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