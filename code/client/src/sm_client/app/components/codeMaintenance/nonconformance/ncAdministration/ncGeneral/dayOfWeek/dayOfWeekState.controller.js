// LINT_TAG 518A1789E7BA75A5A3A1DA6CAD05BF1B5F39498029EC031F33CF95B7B4D104B7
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