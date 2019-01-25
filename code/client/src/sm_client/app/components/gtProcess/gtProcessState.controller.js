// LINT_TAG FAE17FE82AA416A9DDB5D73770434AE7B613CDB200D4F394823851AA83CC394B
'use strict';
import $log from 'hlog';
import GtProcessController from './gtProcess.controller';

//This controller is used by the shopFloorExecution directive.  It just passes the name to shopFloorExecutionController
//Place any required functionality for shopFloorExecution state in shopFloorExecutionController, not here.
class GtProcessStateController extends GtProcessController {
    constructor ( dataService, gtprocessdomain, gtprocessservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( 'gtprocess', dataService, gtprocessdomain, gtprocessservice, $state, $stateParams, $q, $scope, $timeout );
        this.scope = $scope;
        this.activate();
    }
    activate () {
        $log.info( "GtProcessStateController activate" );
        super.activate();
    }
}

export default GtProcessStateController;