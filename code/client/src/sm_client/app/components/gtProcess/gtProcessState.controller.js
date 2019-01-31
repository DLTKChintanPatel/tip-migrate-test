// LINT_TAG 19C6BCDEC619755D13A5689B6826EF79515C31B882A8578F4E3804B3D2CFFD77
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