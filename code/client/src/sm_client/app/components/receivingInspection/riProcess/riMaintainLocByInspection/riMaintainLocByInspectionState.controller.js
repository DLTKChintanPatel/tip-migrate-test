// LINT_TAG F1B1A0CE470FC0D918D50A62409C0117A329C9A8892C31F35E2E607D756EE893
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
