// LINT_TAG 3E0AB4382D700C5D2C92EE6E3A62AFB0A372E3F653E07DAA41772367275AAD5F
'use strict';
import $log from 'hlog';
import RiMaintainLocByInspectionController from './RiMaintainLocByInspection.controller';

class RiMaintainLocByInspectionStateController extends RiMaintainLocByInspectionController{
      constructor(dataService, rimaintainlocbyinspectiondomain, rimaintainlocbyinspectionservice, $state, $stateParams, $q, $scope, $timeout){
        super('rimaintainlocbyinspection', dataService, rimaintainlocbyinspectiondomain, rimaintainlocbyinspectionservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default RiMaintainLocByInspectionStateController;
