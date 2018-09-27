// LINT_TAG B45DAE063A786A9679327068DFF5ECE14C0517F3C72393FA00DE3E606955CB5D
'use strict';
import $log from 'hlog';
//import DayOfWeekController from './dayOfWeek.controller';

class DayOfWeekStateController extends DayOfWeekController{
      constructor(dataService, dayofweekdomain, dayofweekservice, $state, $stateParams, $q, $scope, $timeout){
        super('dayOfWeek', dataService, dayofweekdomain, dayofweekservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default DayOfWeekStateController;