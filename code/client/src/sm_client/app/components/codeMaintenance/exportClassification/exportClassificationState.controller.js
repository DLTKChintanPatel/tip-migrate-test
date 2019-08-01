// LINT_TAG 708ECE9B4D630F7F2D5E560682BB0D06E69B9F12BEA10E9062D288FA68CBE9FA
'use strict';
import ExportClassificationController from './exportClassification.controller';

class ExportClassificationStateController extends ExportClassificationController {
    constructor(dataService, exportClassificationDomain, exportClassificationService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('exportClassification', exportClassificationService, dataService, $state, exportClassificationDomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default ExportClassificationStateController;