// LINT_TAG BF57B972A58659C7A2B5686FC3FE18D009EEA31769FAC1E279AF212AD7754FAE
'use strict';
import TraceableBOMController from './traceableBOM.controller';

class TraceableBOMStateController extends TraceableBOMController {
	constructor ( traceableBOMService, dataService, $state, traceablebomdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService ) {
        super( 'traceableBOM', traceableBOMService, dataService, traceablebomdomain, $state, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService );
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}


export default TraceableBOMStateController;
