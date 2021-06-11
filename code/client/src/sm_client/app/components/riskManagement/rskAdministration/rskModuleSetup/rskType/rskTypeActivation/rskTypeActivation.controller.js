// LINT_TAG 6A63B3F1725B22D190618D968A8B43E2677D32BB4B70A3FD534BF8964E3BA1C6
'use strict';

import RskTypeController from '../rskType.controller';

class RskTypeActivationController extends RskTypeController {
    constructor(rskTypeActivationService, dataService, $state, rskTypeDomain, $q, $scope, $timeout, rskTypeService, messageDialogBoxService) {
        super("rskTypeActivation", rskTypeService, dataService, $state, rskTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.rskTypeActivationService = rskTypeActivationService;
        if (this.domain.timeOfDayWarn) {
            this.domain.timeOfDayWarn = false;
            this.doFocus("nextRunDate");
        }
    }

    scheduleStatusChanged() {
        if (this.domain.currentSelectedRecord.scheduleAutomation == "M") {
            this.domain.currentSelectedRecord.nextRunDate = null;
        } else {
            this.domain.currentSelectedRecord.nextRunDate = new Date();
            this.domain.currentSelectedRecord.nextRunDate.setHours(1, 0, 0, 0);
        }
        this.dataModified();
    }
}

export default RskTypeActivationController;
