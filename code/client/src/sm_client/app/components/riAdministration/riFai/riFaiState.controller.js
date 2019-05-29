
// LINT_TAG 95DD215A34E4DA70AEFF3D7A218219AD3F3AABE7AF011B19A2744813897FA3DF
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