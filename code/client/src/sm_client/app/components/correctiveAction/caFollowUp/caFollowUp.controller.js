'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class CaFollowUpController extends CorrectiveActionController {
    constructor(caFollowUpService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope) {
        super('caFollowUp', dataService, correctiveactiondomain, $state, $stateParams, $q, $scope);
        
        //This code sets the tabs active and inactive.  Move to a common routine or make a tab component.         
        $("#caDiscrepancy").removeClass("active");
        $("#caIdentification").removeClass("active");
        $("#caCauseCorrectiveAction").removeClass("active");
        $("#caFollowUp").addClass("active");
        $("#caClosure").removeClass("active");
        $("#caList").removeClass("active");
    }
    
    
}

export default CaFollowUpController;
