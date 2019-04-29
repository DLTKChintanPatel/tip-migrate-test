// LINT_TAG 17366742272AD5578130F940D345E2ED797ABA76632171D1D7CE18AE03E641C1
'use strict';
import $log from 'hlog';
import FracasController from '../fracas.controller';

//This controller is used by the shopFloorExecution directive.  It just passes the name to shopFloorExecutionController
//Place any required functionality for shopFloorExecution state in shopFloorExecutionController, not here.
class FracasDetailController extends FracasController {
    constructor ( dataService, fracasDomain, fracasDetailService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super( 'fracasDetail', dataService, fracasDomain, fracasDetailService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService );
        
        this.fracasDetailService = fracasDetailService;
    }
    
    
}

export default FracasDetailController;