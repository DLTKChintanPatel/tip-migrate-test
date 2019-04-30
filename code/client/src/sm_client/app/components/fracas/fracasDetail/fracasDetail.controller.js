// LINT_TAG C09F942ECE137D3021C589680311173E37177D4B8C8E0C746944506CDCC516A3
'use strict';
import $log from 'hlog';
import FracasController from '../fracas.controller';

//This controller is used by the shopFloorExecution directive.  It just passes the name to shopFloorExecutionController
//Place any required functionality for shopFloorExecution state in shopFloorExecutionController, not here.
class FracasDetailController extends FracasController {
    constructor(dataService, fracasDomain, fracasDetailService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('fracasDetail', dataService, fracasDomain, fracasDetailService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);

        this.fracasDetailService = fracasDetailService;


    }

    changed() {
        $log.info("changed");
        this.domain.recordEdited = true;
    }
}

export default FracasDetailController;