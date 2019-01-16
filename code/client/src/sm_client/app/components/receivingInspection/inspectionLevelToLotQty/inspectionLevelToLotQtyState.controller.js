// LINT_TAG 8088985C853B2F603BEC8492CB5E48A607EDAAC83B5BE12AD84FD9831B4C7204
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
