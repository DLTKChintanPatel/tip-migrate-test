'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';
import GridController from '../../grid/grid.controller';

class CapabilityCodeController extends CodeMaintenanceController {
    constructor(capabilityCodeService, dataService, $state, codemaintenancedomain, $stateParams, $q, $scope) {
        super('capabilityCode', dataService, codemaintenancedomain, $state, $stateParams, $q, $scope);


        // if(this.dataService.getUser().getUserData().isAdmin == true){
        //     $(".tipitem .margin-betn-divs").removeAttr("ui-sortable");
        //     $("tipadminuidrawer").removeAttr("ui-sortable");
        // }
    }
   
}

export default CapabilityCodeController;
