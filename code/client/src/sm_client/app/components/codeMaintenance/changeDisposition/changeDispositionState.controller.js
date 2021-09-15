// LINT_TAG E122D3A44BCC476A51E3F74F913C8742D74CA676F59471B9B7581D5A62DB2641
'use strict';
import ChangeDispositionController from './changeDisposition.controller';

class ChangeDispositionStateController extends ChangeDispositionController {
    constructor(dataService, changeDispositionDomain, changeDispositionService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('changeDisposition', changeDispositionService, dataService, $state, changeDispositionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default ChangeDispositionStateController;