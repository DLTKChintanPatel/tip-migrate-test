// LINT_TAG 645A0D71A6442144FEDDFA1259CF81182A1F414E9556AB7790D07070E3FE52C
'use strict';
import $log from 'hlog';
import TmPersonalToSkillRelationController from './tmPersonnelToSkillRelation.controller';

//This controller is used by the tmSkillLevel directive.  It just passes the name to TmPersonalToSkillRelationController
//Place any required functionality for tmSkillLevel state in TmClassSchedulingController, not here.
class TmPersonalToSkillRelationStateController extends TmPersonalToSkillRelationController {
    constructor(dataService, tmpersonneltoskillrelationdomain, tmpersonneltoskillrelationservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('tmpersonneltoskillrelation', dataService, tmpersonneltoskillrelationdomain, tmpersonneltoskillrelationservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default TmPersonalToSkillRelationStateController;