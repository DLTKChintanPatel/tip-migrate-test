// LINT_TAG 7D0B11CE46239E81F8EE49A789A1620C72DBED7D263DC08024FC5F778B6A424F
'use strict';
import $log from 'hlog';
import TmSkillLevelController from './tmSkillLevel.controller';

//This controller is used by the tmSkillLevel directive.  It just passes the name to TmSkillLevelController
//Place any required functionality for tmSkillLevel state in TmClassSchedulingController, not here. 
class TmSkillLevelStateController extends TmSkillLevelController{
      constructor(dataService, tmskillleveldomain, tmskilllevelservice, $state, $stateParams, $q, $scope, $timeout){
        super('tmskilllevel', dataService, tmskillleveldomain, tmskilllevelservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default TmSkillLevelStateController;