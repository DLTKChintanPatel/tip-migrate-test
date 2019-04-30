// LINT_TAG 58742C212A7DA7B698FD1FC08D949E04598FC0324E3997F4E70AFAE433A1F972
'use strict';
import $log from 'hlog';
import ProgramToNotificationRelationController from './programToNotificationRelation.controller';

class ProgramToNotificationRelationStateController extends ProgramToNotificationRelationController{
      constructor(dataService, programtonotificationrelationdomain, programtonotificationrelationservice, $state, $stateParams, $q, $scope, $timeout){
        super('programToNotificationRelation', dataService, programtonotificationrelationdomain, programtonotificationrelationservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default ProgramToNotificationRelationStateController;