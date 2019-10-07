// LINT_TAG 16CF88BE9E1F9A497C8976C99C0CD4EC0F294D5E92804D869F6437C0EB327AA2
'use strict';
import $log from 'hlog';
import TmSkillLevelController from './tmSkillLevel.controller';

//This controller is used by the tmSkillLevel directive.  It just passes the name to TmSkillLevelController
//Place any required functionality for tmSkillLevel state in TmClassSchedulingController, not here.
class TmSkillLevelStateController extends TmSkillLevelController {
    constructor(dataService, tmskillleveldomain, tmskilllevelservice, $state, $stateParams, $q, $scope, $timeout) {
        super('tmskilllevel', dataService, tmskillleveldomain, tmskilllevelservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default TmSkillLevelStateController;