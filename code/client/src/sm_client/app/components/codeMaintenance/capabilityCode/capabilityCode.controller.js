'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';
import GridController from '../../grid/grid.controller';

class CapabilityCodeController extends CodeMaintenanceController {
    constructor(capabilityCodeService, dataService, $state, codemaintenancedomain, $stateParams, $q, $scope) {
        super('capabilityCode', dataService, codemaintenancedomain, $state, $stateParams, $q, $scope);
        super.activate();
        this.gridContainer = 'gridContainer';
        this.capabilityCodeService = capabilityCodeService;
        this.gridInstance = null;
        this.gridConfig = null;
        this.gridConfig = new GridController().getGridDefaultConfig();      //Load default config from Grid Component
        this.gridConfig['columns'] = this.capabilityCodeService.getCapabilityCodeGridColumns();
        // if(this.dataService.getUser().getUserData().isAdmin == true){
        //     $(".tipitem .margin-betn-divs").removeAttr("ui-sortable");
        //     $("tipadminuidrawer").removeAttr("ui-sortable");
        // }
    }
   
}

export default CapabilityCodeController;
