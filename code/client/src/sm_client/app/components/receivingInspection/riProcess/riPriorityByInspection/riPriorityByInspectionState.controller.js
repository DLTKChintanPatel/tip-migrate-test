// LINT_TAG DD120DBE25FBDC0AEE600F525058432161ADB09BA6F6E161C18B26CB62301491
'use strict';
import $log from 'hlog';
import RiPriorityByInspectionController from './riPriorityByInspection.controller';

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
