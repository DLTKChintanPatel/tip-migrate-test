// LINT_TAG 862DAD90A38A0F76B54F19A2540CB7E1EB2646D5D5EED32758977A97E67326B8
'use strict';
import $log from 'hlog';
import BusinessUnitSetupController from '../businessUnitSetup.controller';

import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openSkillLevelFindForm } from '../../../common/skillLevelFindForm/skillLevelFindForm.controller';

class BusinessUnitCronSchedulerController extends BusinessUnitSetupController {
    constructor(name, dataService, businessUnitSetupDomain, businessUnitCronSchedulerService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, businessUnitSetupDomain, businessUnitCronSchedulerService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        super.activate();
    }
}

export default BusinessUnitCronSchedulerController;
