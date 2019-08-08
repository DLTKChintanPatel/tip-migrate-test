// LINT_TAG 5AAB0E342C0D687341528A6DC5B15C0E3738F1CDFF0680A7F1C07389F320B5FF
'use strict';
import $log from 'hlog';
import BusinessUnitSetupController from '../businessUnitSetup.controller';

import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openSkillLevelFindForm } from '../../../common/skillLevelFindForm/skillLevelFindForm.controller';

class BusinessUnitIntegrationController extends BusinessUnitSetupController {
    constructor(name, dataService, businessUnitSetupDomain, businessUnitIntegrationService, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, businessUnitSetupDomain, businessUnitIntegrationService, $state, $stateParams, $q, $scope, $timeout);
        super.activate();
    }
}

export default BusinessUnitIntegrationController;
