'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class CaFollowUpController extends CorrectiveActionController {
    constructor(caFollowUpService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope) {
        super('caFollowUp', dataService, correctiveactiondomain, $state, $stateParams, $q, $scope);
        
    }
    
    
}

export default CaFollowUpController;
