// LINT_TAG 20A6B0CAB1EC128B01247D1E2C400F08D15C565C86E2826383BD9FA3E6AC8861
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
