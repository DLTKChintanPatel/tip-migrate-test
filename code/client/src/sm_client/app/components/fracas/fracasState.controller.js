// LINT_TAG B94271A8980177D17522DB586DB3ABD5194C78F559DC679C0E9865BBF1AD2C70
'use strict';
import $log from 'hlog';
import FracasController from './fracas.controller';

//This controller is used by the shopFloorExecution directive.  It just passes the name to shopFloorExecutionController
//Place any required functionality for shopFloorExecution state in shopFloorExecutionController, not here.
class FracasStateController extends FracasController {
    constructor ( dataService, fracasdomain, fracasservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super( 'fracas', dataService, fracasdomain, fracasservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService );
        this.scope = $scope;
        this.activate();
    }
    activate () {
        $log.info( "FracasStateController activate" );
        super.activate();
    }
}

export default FracasStateController;