// LINT_TAG CB26D85778647D8A135B6463F6E0672B3846CF3669A41A25BB277C27C704FC3B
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