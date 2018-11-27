// LINT_TAG EBCC994BBA8D79E24F7E282FA99C55D23E8DC9CC29122AB331E5E8C713E35E42
'use strict';
import $log from 'hlog';
import NonconformanceController from './nonconformance.controller';

//This controller is used by the correctiveAction directive.  It just passes the name to correctiveActionController
//Place any required functionality for correctiveAction state in correctiveActionController, not here. 
class NonconformanceStateController extends NonconformanceController{
      constructor(dataService, nonconformancedomain,nonconformanceservice, $state, $stateParams, $q, $scope, $compile, $timeout, $location){
        super('nonconformance', dataService, nonconformancedomain,nonconformanceservice, $state, $stateParams, $q, $scope, $compile, $timeout, $location);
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