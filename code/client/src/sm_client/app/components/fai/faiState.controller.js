'use strict';
import FaiController from './fai.controller';

//This controller is used by the shopFloorExecution directive.  It just passes the name to shopFloorExecutionController
//Place any required functionality for shopFloorExecution state in shopFloorExecutionController, not here.
class FaiStateController extends FaiController {
    constructor ( dataService, faidomain, faiservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( 'fai', dataService, faidomain, faiservice, $state, $stateParams, $q, $scope, $timeout );
        this.scope = $scope;
        this.activate();
    }
    activate () {
        super.activate();
    }
}

export default FaiStateController;