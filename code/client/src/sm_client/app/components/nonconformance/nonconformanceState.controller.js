// LINT_TAG DB29031FFDE0E7120F348CBD4AE21063168476F4FBE1F90802FCED9838976578
'use strict';
import $log from 'hlog';
import NonconformanceController from './nonconformance.controller';

//This controller is used by the correctiveAction directive.  It just passes the name to correctiveActionController
//Place any required functionality for correctiveAction state in correctiveActionController, not here. 
class NonconformanceStateController extends NonconformanceController{
      constructor(dataService, nonconformancedomain,nonconformanceservice, $state, $stateParams, $q, $scope, $timeout){
        super('nonconformance', dataService, nonconformancedomain,nonconformanceservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
        if( this.userData.moduleId == this.enums.MODULE_NAME.SFE ){
            this.scope.$emit('SFE_SPLITTER_LOAD');
        }
    }   
    activate() {      
        super.activate();        
    }    
}

export default NonconformanceStateController;