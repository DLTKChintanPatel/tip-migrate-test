// LINT_TAG 2F40516CE7585A578B8BF23FE6A1A70E1D43D19500175C3E41FAC6665BE55CC0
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