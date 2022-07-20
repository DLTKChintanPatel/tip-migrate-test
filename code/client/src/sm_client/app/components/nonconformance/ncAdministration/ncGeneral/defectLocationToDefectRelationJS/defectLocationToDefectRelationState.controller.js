// LINT_TAG B206129D51A9AC31B1379BBF4EE9BEA79CBD11C7CE313913BCBA7EEFAB82E9C4
'use strict';
import $log from 'hlog';
import DefectLocationToDefectRelationController from './defectLocationToDefectRelation.controller';

class DefectLocationToDefectRelationStateController extends DefectLocationToDefectRelationController {
    constructor(dataService, defectlocationtodefectrelationdomain, defectlocationtodefectrelationservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('defectLocationToDefectRelation', dataService, defectlocationtodefectrelationdomain, defectlocationtodefectrelationservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default DefectLocationToDefectRelationStateController;