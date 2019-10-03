// LINT_TAG D11429D7CF669259077A98D6B8AB175EEFEDCEAB7D4C14D3ED8D76704F6AE489
'use strict';

import AssetFamilyController from './assetFamily.controller';

class AssetFamilyStateController extends AssetFamilyController {
    constructor(dataService, assetFamilyDomain, assetFamilyService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('assetfamily', assetFamilyService, dataService, $state, assetFamilyDomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default AssetFamilyStateController;