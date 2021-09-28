// LINT_TAG 956C4A30364D0D1AC2A5EFA5745559F1CCF21C42002D2CBC18DC877FC8A07F62
'use strict';

import RskTypeController from '../rskType.controller';

class RskTypeActivationController extends RskTypeController {
    constructor(rskTypeActivationService, dataService, $state, rskTypeDomain, $q, $scope, $timeout, rskTypeService, messageDialogBoxService) {
        super("rskTypeActivation", rskTypeService, dataService, $state, rskTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.rskTypeActivationService = rskTypeActivationService;
        this.nmpOptions = [
            {
                "id":   'N',
                "name": this.vari[0].NMP_NO_MESSAGE
            }, {
                "id":   'M',
                "name": this.vari[0].NMP_MESSAGE
            }, {
                "id":   'P',
                "name": this.vari[0].NMP_PREVENT
            }
        ];
        if (this.domain.timeOfDayWarn) {
            this.domain.timeOfDayWarn = false;
            this.doFocus("nextRunDate");
        }
    }

    validateSpecifiedRatio () {
        if (!this.domain.currentSelectedRecord.riskPrioritySpecRatio) {
            this.domain.currentSelectedRecord.riskPrioritySpecRatio = 0;
        }
    }
}

export default RskTypeActivationController;
