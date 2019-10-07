// LINT_TAG A362B4BE631EC911CE020EB680DFE05144A288334A4B5A75D3DEAD9FA409EF53
'use strict';
import $log from 'hlog';
import TmPersonalToSkillRelationController from './tmPersonnelToSkillRelation.controller';

//This controller is used by the tmSkillLevel directive.  It just passes the name to TmPersonalToSkillRelationController
//Place any required functionality for tmSkillLevel state in TmClassSchedulingController, not here.
class TmPersonalToSkillRelationStateController extends TmPersonalToSkillRelationController {
    constructor(dataService, tmpersonneltoskillrelationdomain, tmpersonneltoskillrelationservice, $state, $stateParams, $q, $scope, $timeout) {
        super('tmpersonneltoskillrelation', dataService, tmpersonneltoskillrelationdomain, tmpersonneltoskillrelationservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default TmPersonalToSkillRelationStateController;