'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';
import GridController from '../../grid/grid.controller';

class SupplierStatusController extends CodeMaintenanceController {
    constructor(supplierStatusService, dataService, $state, codemaintenancedomain, $stateParams, $q, $scope) {
        super('supplierStatus', dataService, codemaintenancedomain, $state, $stateParams, $q, $scope);


        // if(this.dataService.getUser().getUserData().isAdmin == true){
        //     $(".tipitem .margin-betn-divs").removeAttr("ui-sortable");
        //     $("tipadminuidrawer").removeAttr("ui-sortable");
        // }
    }
   
}

export default SupplierStatusController;
