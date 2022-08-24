// LINT_TAG C2476612EB327663BAA1C42EA2933EE72FC4C103EC9562DDD831BDF688B4FA8A
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import BusinessUnitSetupController from '../businessUnitSetup.controller';

import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openSkillLevelFindForm } from '../../../common/skillLevelFindForm/skillLevelFindForm.controller';

class BusinessUnitCronSchedulerController extends BusinessUnitSetupController {
    constructor(name, dataService, businessUnitSetupDomain, businessUnitCronSchedulerService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, businessUnitSetupDomain, businessUnitCronSchedulerService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        super.activate();
    }

    showLaborDataSyncTab() {
        this.userData = this.dataService.getUser().getUserData();
        let sendLaborChargingDataExt = lodash.get(this.userData, 'businessUnitObj.gBusinessUnitExt.sendLaborChargingDataExt', null);
        return sendLaborChargingDataExt == 'T';
    }
}

export default BusinessUnitCronSchedulerController;
