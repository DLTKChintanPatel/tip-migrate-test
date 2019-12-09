// LINT_TAG BE7CC75C21676C883B3C79A049A3847C8EFE20520D22B78D0544821F52E9AE60
'use strict';
import SampleAdjustController from './sampleAdjust.controller';

class SampleAdjustStateController extends SampleAdjustController {
    constructor(dataService, sampleAdjustDomain, sampleAdjustService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('sampleAdjust', sampleAdjustService, dataService, $state, sampleAdjustDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.sampleAdjustService = sampleAdjustService;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default SampleAdjustStateController;
