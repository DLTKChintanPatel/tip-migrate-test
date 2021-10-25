// LINT_TAG 650D2865422737251D65AD47B3F8044F836D426691B345503AA38724D4A327DC
'use strict';
import ChTypeController from './chType.controller';

class ChTypeStateController extends ChTypeController {
    constructor(dataService, chTypeDomain, chTypeService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('chType', chTypeService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default ChTypeStateController;
