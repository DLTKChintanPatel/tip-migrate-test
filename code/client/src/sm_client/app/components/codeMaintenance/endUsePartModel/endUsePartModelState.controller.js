// LINT_TAG 16277F66587EAE16B9CFEE862448E2D41632A3FF71B609F59AA627AF726EED5
'use strict';
import EndUsePartModelController from './endUsePartModel.controller';

class EndUsePartModelStateController extends EndUsePartModelController {
    constructor(dataService, endUsePartModelDomain, endUsePartModelService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('endUsePartModel', endUsePartModelService, dataService, $state, endUsePartModelDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default EndUsePartModelStateController;