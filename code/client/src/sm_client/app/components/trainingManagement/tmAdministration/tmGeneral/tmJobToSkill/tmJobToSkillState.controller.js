// LINT_TAG DFB87C64CF2997B0C6042CFD2A03AE15368C10C003F5415508B48CD6E5EA6BB3
'use strict';
import TmJobToSkillController from './tmJobToSkill.controller'

class TmJobToSkillStateController extends TmJobToSkillController {
    constructor(dataService, tmJobToSkillDomain, tmJobToSkillService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('tmJobToSkill', tmJobToSkillService, dataService, $state, tmJobToSkillDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default TmJobToSkillStateController;
