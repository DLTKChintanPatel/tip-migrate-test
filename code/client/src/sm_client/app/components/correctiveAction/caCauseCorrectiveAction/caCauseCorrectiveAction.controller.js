'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class caCauseCorrectiveActionController extends CorrectiveActionController {
    constructor(caCauseCorrectiveActionService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope) {
        super('caCauseCorrectiveAction', dataService, correctiveactiondomain, $state, $stateParams, $q, $scope);
        
    }
    
    
}

export default caCauseCorrectiveActionController;
