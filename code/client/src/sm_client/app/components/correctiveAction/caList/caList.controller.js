'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class CaListController extends CorrectiveActionController {
    constructor(caListService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope) {
        super('caList', dataService, correctiveactiondomain, $state, $stateParams, $q, $scope);
        
        //This code sets the tabs active and inactive.  Move to a common routine or make a tab component.         
        $("#caDiscrepancy").removeClass("active");
        $("#caIdentification").removeClass("active");
        $("#caCauseCorrectiveAction").removeClass("active");
        $("#caFollowUp").removeClass("active");
        $("#caClosure").removeClass("active");
        $("#caList").addClass("active");
    }
    
    
}

export default CaListController;
