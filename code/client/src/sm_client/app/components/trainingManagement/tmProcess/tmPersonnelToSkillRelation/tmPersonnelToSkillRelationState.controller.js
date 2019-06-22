// LINT_TAG 2DBF9F4422650A6930DCB709D5F9A41DB3DC05CEE52BECDFD936167B902D14CE
'use strict';
import $log from 'hlog';
import TmPersonalToSkillRelationController from './tmPersonnelToSkillRelation.controller';

//This controller is used by the tmSkillLevel directive.  It just passes the name to TmPersonalToSkillRelationController
//Place any required functionality for tmSkillLevel state in TmClassSchedulingController, not here. 
class TmPersonalToSkillRelationStateController extends TmPersonalToSkillRelationController{
      constructor(dataService, tmpersonneltoskillrelationdomain, tmpersonneltoskillrelationservice, $state, $stateParams, $q, $scope, $timeout){
        super('tmpersonneltoskillrelation', dataService, tmpersonneltoskillrelationdomain, tmpersonneltoskillrelationservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default TmPersonalToSkillRelationStateController;