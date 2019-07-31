// LINT_TAG 562F81872E7167D48406CF7173C51181A3AFAA2428C86AD0BB85B213B14DAFAA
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