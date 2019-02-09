// LINT_TAG 8C720D30F80D40047CDC6ABAE6E7D8188B4B3D9CB3A4339DA5A851336FC1CC64
'use strict';
import $log from 'hlog';
import AcWorkDayController from './acWorkDay.controller';

class AcWorkDayStateController extends AcWorkDayController{
      constructor(dataService, acworkdaydomain, acworkdayservice, $state, $stateParams, $q, $scope, $timeout){
        super('AcWorkDayController', dataService, acworkdaydomain, acworkdayservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default AcWorkDayStateController;