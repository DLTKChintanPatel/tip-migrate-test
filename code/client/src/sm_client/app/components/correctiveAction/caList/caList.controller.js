'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class CaListController extends CorrectiveActionController {
    constructor(caListService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope) {
        super('caList', dataService, correctiveactiondomain, $state, $stateParams, $q, $scope);
        
    }
    
    
}

export default CaListController;
