// LINT_TAG DCE6AFF2D91202BB0C1EC1E5BEACDDA8C861BA98E1692144B57F616EA07A966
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
