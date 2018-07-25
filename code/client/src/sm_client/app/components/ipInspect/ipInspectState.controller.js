'use strict';
import $log from 'hlog';
import IpInspectController from './ipInspect.controller';

//This controller is used by the shopFloorExecution directive.  It just passes the name to shopFloorExecutionController
//Place any required functionality for shopFloorExecution state in shopFloorExecutionController, not here.
class IpInspectStateController extends IpInspectController {
    constructor ( dataService, ipinspectdomain, ipinspectservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( 'ipinspect', dataService, ipinspectdomain, ipinspectservice, $state, $stateParams, $q, $scope, $timeout );
        this.scope = $scope;
        this.activate();
    }
    activate () {
        $log.info( "IpInspectStateController activate" );
        super.activate();
    }
}

export default IpInspectStateController;