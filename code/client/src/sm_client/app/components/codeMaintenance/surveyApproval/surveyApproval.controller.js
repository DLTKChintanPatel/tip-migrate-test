'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';
import GridController from '../../grid/grid.controller';

class SurveyApprovalController extends CodeMaintenanceController {
    constructor(surveyApprovalService, dataService, $state, codemaintenancedomain, $stateParams, $q, $scope) {
        super('surveyApproval', dataService, codemaintenancedomain, $state, $stateParams, $q, $scope);


        // if(this.dataService.getUser().getUserData().isAdmin == true){
        //     $(".tipitem .margin-betn-divs").removeAttr("ui-sortable");
        //     $("tipadminuidrawer").removeAttr("ui-sortable");
        // }
    }
   
}

export default SurveyApprovalController;
