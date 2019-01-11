// LINT_TAG B10B0F72455A542B265380402C92D1512A74BC1A569B5259971EB1EBA93CB4E2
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