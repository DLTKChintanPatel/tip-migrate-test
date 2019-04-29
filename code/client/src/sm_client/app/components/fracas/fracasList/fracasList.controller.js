// LINT_TAG 8441C11911927DB243FF804A6427BF6D6F5A06A62B528644AA65D4930437DE60
'use strict';
import $log from 'hlog';
import FracasController from '../fracas.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';

//This controller is used by the shopFloorExecution directive.  It just passes the name to shopFloorExecutionController
//Place any required functionality for shopFloorExecution state in shopFloorExecutionController, not here.
class FracasListController extends FracasController {
    constructor ( dataService, fracasDomain, fracasListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super( 'fracasList', dataService, fracasDomain, fracasListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService );
        
        this.fracasListService = fracasListService;
    }
    
    
}

export default FracasListController;