// LINT_TAG DE6403E4CB2C782ED7271DC11E9F8B1B1ECC453B57A1F6C0836904582E51DB85
'use strict';

import ApqTypeController from '../apqType.controller';

class ApqTypeActivationController extends ApqTypeController {
    constructor(apqTypeActivationService, dataService, $state, apqTypeDomain, $q, $scope, $timeout, apqTypeService, messageDialogBoxService) {
        super("apqTypeActivation", apqTypeService, dataService, $state, apqTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.apqTypeActivationService = apqTypeActivationService;
        if (this.domain.timeOfDayWarn) {
            this.domain.timeOfDayWarn = false;
            this.doFocus("timeOfDayToRun");
        }
    }

    scheduleStatusChanged() {
        if (this.domain.currentSelectedRecord.scheduleAutomation == "M") {
            this.domain.currentSelectedRecord.timeOfDayToRunUi = null;
        } else {
            this.domain.currentSelectedRecord.timeOfDayToRunUi = new Date();
            this.domain.currentSelectedRecord.timeOfDayToRunUi.setHours(1, 0, 0, 0);
        }
        this.dataModified();
    }
}

export default ApqTypeActivationController;
