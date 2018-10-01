// LINT_TAG DA382E6CDC97D0205FF9F48215D27E47B226D8091E7C3E9BD43A0602FF067137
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