// LINT_TAG 5C02AF735DDB80F850417A4B67A47F7ADC69102E54CFF8DA3762DC32F8E699BF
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
