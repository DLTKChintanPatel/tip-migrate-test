// LINT_TAG F1CECBA4E28C95D2B5AF092CE5B68E7CF834B99E6CC76B18CF64E36DCD5F3615
'use strict';
import InspectionLevelController from './inspectionLevel.controller'

class InspectionLevelStateController extends InspectionLevelController {
    constructor(dataService, inspectionLevelDomain, inspectionLevelService, $state, $stateParams, $q, $scope, $timeout){
        super('inspectionLevel', inspectionLevelService, dataService, $state, inspectionLevelDomain, $stateParams, $q, $scope,$timeout);
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default InspectionLevelStateController;