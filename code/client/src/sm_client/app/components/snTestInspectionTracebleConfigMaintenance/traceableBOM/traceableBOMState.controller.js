// LINT_TAG D8767B669B856062CD091BE834A02F25AA3FC670B87D279366CC8192CE2E1EF4
'use strict';
import TraceableBOMController from './traceableBOM.controller';

class TraceableBOMStateController extends TraceableBOMController {
	constructor ( traceableBOMService, dataService, $state, traceablebomdomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'traceableBOM', traceableBOMService, dataService, traceablebomdomain, $state, $stateParams, $q, $scope, $location, $timeout );
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}


export default TraceableBOMStateController;
