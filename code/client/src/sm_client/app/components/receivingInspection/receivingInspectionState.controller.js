// LINT_TAG 8795900B8953888C36B096330DC85A204744F74D1B62676FE5E9C979FE8D2FDC
'use strict';
import ReceivingInspectionController from './receivingInspection.controller'

class ReceivingInspectionStateController extends ReceivingInspectionController {
    constructor(dataService, receivingInspectionDomain, receivingInspectionService, $state, $stateParams, $q, $scope, $timeout){
        super('receivingInspection', receivingInspectionService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope,$timeout);
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default ReceivingInspectionStateController;