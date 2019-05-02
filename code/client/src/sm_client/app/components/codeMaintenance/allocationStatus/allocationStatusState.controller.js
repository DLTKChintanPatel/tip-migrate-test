// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import AllocationStatusController from './allocationStatus.controller'

class AllocationStatusStateController extends AllocationStatusController {
    constructor(dataService, allocationStatusDomain, allocationStatusService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('allocationstatus', allocationStatusService, dataService, $state, $timeout, allocationStatusDomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
        allocationStatusDomain.clear();
    }

    activate(){
        super.activate();
    }
}

export default AllocationStatusStateController;
