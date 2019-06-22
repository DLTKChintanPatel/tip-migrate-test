// LINT_TAG 8DAAAAA72153F3ACC6FA15F94A2D10C6DB374AC5F3904FB442328EB8DC28C6E
'use strict';
import MachineCodeController from './machineCode.controller'

class MachineCodeStateController extends MachineCodeController {
    constructor(dataService, $state, machineCodeDomain, $stateParams, $q, $scope, $location, $timeout, machineCodeService, messageDialogBoxService) {
        super('machineCode', machineCodeService, dataService, $state, machineCodeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default MachineCodeStateController;