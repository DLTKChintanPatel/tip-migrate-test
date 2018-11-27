// LINT_TAG AB102BD6FFD854D74EBD0503695D16E3F1313BD1D363722068ED6F719D24F61C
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