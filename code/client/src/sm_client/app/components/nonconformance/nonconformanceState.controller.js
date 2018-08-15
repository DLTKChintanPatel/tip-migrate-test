'use strict';
import $log from 'hlog';
import NonconformanceController from './nonconformance.controller';
import { showFirstPane } from '../splitter/splitter';

//This controller is used by the correctiveAction directive.  It just passes the name to correctiveActionController
//Place any required functionality for correctiveAction state in correctiveActionController, not here. 
class NonconformanceStateController extends NonconformanceController{
      constructor(dataService, nonconformancedomain,nonconformanceservice, $state, $stateParams, $q, $scope, $timeout){
        super('nonconformance', dataService, nonconformancedomain,nonconformanceservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
        // if(this.userData.moduleId == this.enums.MODULE_NAME.SFE){
        //     showFirstPane("ShopFloorSplitter");
        // }
        
    }   
    activate() {      
        super.activate();        
    }    
}

export default NonconformanceStateController;