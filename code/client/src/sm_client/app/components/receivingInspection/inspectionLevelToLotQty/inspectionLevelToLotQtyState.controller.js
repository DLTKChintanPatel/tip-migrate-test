// LINT_TAG 985C58C270A5252B6F97205783F4E284F30D5DA7973CE45963F95BDC248808F9
'use strict';
import InspectionLevelToLotQtyController from './inspectionLevelToLotQty.controller'

class InspectionLevelToLotQtyStateController extends InspectionLevelToLotQtyController {
    constructor(dataService, inspectionLevelToLotQtyDomain, inspectionLevelToLotQtyService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('inspectionLevelToLotQty', inspectionLevelToLotQtyService, dataService, $state, inspectionLevelToLotQtyDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default InspectionLevelToLotQtyStateController;
