// LINT_TAG 9271D3696A8C45A2D220D43BCDC1775A339673D0284B15748330186AC2B3802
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