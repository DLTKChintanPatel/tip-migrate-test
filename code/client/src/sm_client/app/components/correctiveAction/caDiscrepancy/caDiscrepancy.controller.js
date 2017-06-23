'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class caDiscrepancyController extends CorrectiveActionController {
    constructor(caDiscrepancyService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope) {
        super('caDiscrepancy', dataService, correctiveactiondomain, $state, $stateParams, $q, $scope);
        
        //This code sets the tabs active and inactive.  Move to a common routine or make a tab component.         
        $("#caDiscrepancy").addClass("active");
        $("#caIdentification").removeClass("active");
        $("#caCauseCorrectiveAction").removeClass("active");
        $("#caFollowUp").removeClass("active");
        $("#caClosure").removeClass("active");
        $("#caList").removeClass("active");
    }
    
    
}

export default caDiscrepancyController;
