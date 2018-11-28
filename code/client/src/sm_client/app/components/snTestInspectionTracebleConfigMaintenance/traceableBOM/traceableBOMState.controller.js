// LINT_TAG 963CF3F354F56B581832423F325F9F1F74DEC65138DD9B46D0AFF1DD990B6955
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
