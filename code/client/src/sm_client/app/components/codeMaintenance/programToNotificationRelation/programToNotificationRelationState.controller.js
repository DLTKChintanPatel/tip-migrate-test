// LINT_TAG 887C2448E5339B737D792B39D089108758614925BA20A048E02061B29F93906E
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