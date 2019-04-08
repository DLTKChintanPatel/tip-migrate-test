'use strict';
//import CountryCodeController from './countryCode.controller'
import InventoryStatusController from './inventoryStatus.controller';

class InventoryStatusStateController extends InventoryStatusController {
    constructor(dataService, inventoryStatusDomain, inventoryStatusService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('inventoryStatus', inventoryStatusService, dataService, $state, inventoryStatusDomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
        inventoryStatusDomain.clear();
    }

  

    activate(){
        super.activate();
    }
}

export default InventoryStatusStateController;