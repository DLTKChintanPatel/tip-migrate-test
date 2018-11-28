// LINT_TAG 1BA4CB81F1CF683ED22FC9BC5C43CE308EE101242E7F1992E084EE469142BF51
'use strict';
import $log from 'hlog';
import RiPriorityByInspectionController from './RiPriorityByInspection.controller';

class RiPriorityByInspectionStateController extends RiPriorityByInspectionController{
      constructor(dataService, riprioritybyinspectiondomain, riprioritybyinspectionservice, $state, $stateParams, $q, $scope, $timeout){
        super('riprioritybyinspection', dataService, riprioritybyinspectiondomain, riprioritybyinspectionservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default RiPriorityByInspectionStateController;
