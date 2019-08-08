// LINT_TAG 92CD5836268951D177B5D2C2D6EFBCFBEF692EE5B5C4D873F06F4B10E935718D
'use strict';
import $log from 'hlog';
import GtProcessController from './gtProcess.controller';

//This controller is used by the shopFloorExecution directive.  It just passes the name to shopFloorExecutionController
//Place any required functionality for shopFloorExecution state in shopFloorExecutionController, not here.
class GtProcessStateController extends GtProcessController {
    constructor ( dataService, gtprocessdomain, gtprocessservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super( 'gtprocess', dataService, gtprocessdomain, gtprocessservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService );
        this.scope = $scope;
        this.activate();
    }

    activate () {
        $log.info( "GtProcessStateController activate" );
        super.activate();
    }
}

export default GtProcessStateController;