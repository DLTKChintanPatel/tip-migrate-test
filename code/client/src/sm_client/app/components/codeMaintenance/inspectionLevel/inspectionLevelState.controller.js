// LINT_TAG B3CC4583D11621B3EE86FA3F70783864F5ED22E2018DA3409206FBA813904987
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