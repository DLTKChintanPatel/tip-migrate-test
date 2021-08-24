// LINT_TAG 9CB2D17C98D8CE907DFECBB79722611348FA21D456AA65C33C2AEE315EF195E7
'use strict';
import ChangeDispositionController from './changeDisposition.controller';

class ChangeDispositionStateController extends ChangeDispositionController {
    constructor(dataService, changeDispositionDomain, changeDispositionService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('changeDisposition', changeDispositionService, dataService, $state, changeDispositionDomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default ChangeDispositionStateController;