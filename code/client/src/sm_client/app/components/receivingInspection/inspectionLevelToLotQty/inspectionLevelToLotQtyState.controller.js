// LINT_TAG FCA6AF743B9263754AC091798A9A8409F46191E4E92A858C89725A0BE19DA007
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
