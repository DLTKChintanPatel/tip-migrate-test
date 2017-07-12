'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class CaClosureController extends CorrectiveActionController {
    constructor(caClosureService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope) {
        super('caClosure', dataService, correctiveactiondomain, $state, $stateParams, $q, $scope);
        
    }
    
    
}

export default CaClosureController;
