// LINT_TAG F75E5AEE042A1F1A2DF40BE89EA41639DBAC427E918FCB267522DBF4BD5F78AD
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
