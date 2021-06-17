// LINT_TAG F8D97EC4D791253904A33126D053E61A50CBCB5FFCD34C71F7C53019F66B805A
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

    // scheduleStatusChanged() {
    //     if (this.domain.currentSelectedRecord.scheduleAutomation == "M") {
    //         this.domain.currentSelectedRecord.nextRunDate = null;
    //     } else {
    //         this.domain.currentSelectedRecord.nextRunDate = new Date();
    //         this.domain.currentSelectedRecord.nextRunDate.setHours(1, 0, 0, 0);
    //     }
    //     this.dataModified();
    // }
    validateSpecifiedRatio () {
        if (!this.domain.currentSelectedRecord.specifiedRatio) {
            this.domain.currentSelectedRecord.specifiedRatio = 0;
        }
    }
}

export default RskTypeActivationController;
