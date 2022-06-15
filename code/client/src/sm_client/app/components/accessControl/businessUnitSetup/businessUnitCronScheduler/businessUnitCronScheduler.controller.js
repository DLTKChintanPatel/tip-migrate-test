// LINT_TAG C2EDB3D910E74422B7C61F3BB50FAFFC99D40EFF4EB042A47BBD34969B3C353B
'use strict';
import $log from 'hlog';
import BusinessUnitSetupController from '../businessUnitSetup.controller';

import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openSkillLevelFindForm } from '../../../common/skillLevelFindForm/skillLevelFindForm.controller';

class BusinessUnitCronSchedulerController extends BusinessUnitSetupController {
    constructor(name, dataService, businessUnitSetupDomain, businessUnitCronSchedulerService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, businessUnitSetupDomain, businessUnitCronSchedulerService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        super.activate();
        this.userData = this.dataService.getUser().getUserData();
    }
}

export default BusinessUnitCronSchedulerController;
