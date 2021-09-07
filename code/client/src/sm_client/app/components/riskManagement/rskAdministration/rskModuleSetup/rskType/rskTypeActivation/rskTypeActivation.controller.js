// LINT_TAG 531D13340A87DF337880F79D685872738E02607DEFE448CEB2DCBBABC8EF4BA9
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
        if (!this.domain.currentSelectedRecord.specifiedRatio) {
            this.domain.currentSelectedRecord.specifiedRatio = 0;
        }
    }
}

export default RskTypeActivationController;
