// LINT_TAG 2EFA4245F4810835B6F3C457BF0C7BF924DD0A55F1F6C093FA57420EFC2A26E1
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