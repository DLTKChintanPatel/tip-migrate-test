// LINT_TAG 94345FA89DFE8BFB944EDA20620DD732B78135BB4E82CE5CEFB167ADEB51A3A5
'use strict';
import RiWarningController from './riWarning.controller';

class RiWarningStateController extends RiWarningController {
    constructor(dataService, riWarningDomain, riWarningService, $state, $stateParams, $q, $scope, $timeout) {
        super('riwarning', dataService, riWarningDomain, riWarningService, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default RiWarningStateController;