// LINT_TAG 287186FA099219DE0A50F508FCD2DD5E7F88B900927D8C27CFBDF32B9EA7C10F
'use strict';
import InspectionLevelToLotQtyController from './inspectionLevelToLotQty.controller';

class InspectionLevelToLotQtyStateController extends InspectionLevelToLotQtyController {
    constructor(dataService, riinspectionLevelToLotQtyDomain, riinspectionLevelToLotQtyService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('inspectionLevelToLotQty', riinspectionLevelToLotQtyService, dataService, $state, riinspectionLevelToLotQtyDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default InspectionLevelToLotQtyStateController;
