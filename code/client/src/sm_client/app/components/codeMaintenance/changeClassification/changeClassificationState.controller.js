// LINT_TAG E122D3A44BCC476A51E3F74F913C8742D74CA676F59471B9B7581D5A62DB2641
'use strict';
import ChangeClassificationController from './changeClassification.controller';

class ChangeClassificationStateController extends ChangeClassificationController {
    constructor(dataService, changeClassificationDomain, changeClassificationService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('changeClassification', changeClassificationService, dataService, $state, changeClassificationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default ChangeClassificationStateController;