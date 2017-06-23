'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class CaIdentificationController extends CorrectiveActionController {
    constructor(caIdentificationService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope) {
        super('caIdentification', dataService, correctiveactiondomain, $state, $stateParams, $q, $scope);
        
        //This code sets the tabs active and inactive.  Move to a common routine or make a tab component.         
        $("#caDiscrepancy").removeClass("active");
        $("#caIdentification").addClass("active");
        $("#caCauseCorrectiveAction").removeClass("active");
        $("#caFollowUp").removeClass("active");
        $("#caClosure").removeClass("active");
        $("#caList").removeClass("active");
    }
    
    
}

export default CaIdentificationController;
