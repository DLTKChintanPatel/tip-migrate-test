// LINT_TAG 3D4D9504E267EB0EF2701B934F161D377DBE34F11A2EE73C518A3B1E416FDD8E
'use strict';
import $log from 'hlog';
import TmSkillLevelController from './tmSkillLevel.controller';

//This controller is used by the tmSkillLevel directive.  It just passes the name to TmSkillLevelController
//Place any required functionality for tmSkillLevel state in TmClassSchedulingController, not here.
class TmSkillLevelStateController extends TmSkillLevelController {
    constructor(dataService, tmskillleveldomain, tmskilllevelservice, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService) {
        super('tmskilllevel', dataService, tmskillleveldomain, tmskilllevelservice, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default TmSkillLevelStateController;