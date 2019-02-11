// LINT_TAG E32B2BBAD31BED9E2B5276720082BD8402605B3F6917F5445371BA6A72DE04CF
'use strict';
import $log from 'hlog';
import AcWorkDayController from './acWorkDay.controller';

class AcWorkDayStateController extends AcWorkDayController{
      constructor(dataService, acworkdaydomain, acworkdayservice, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService){
        super('AcWorkDayController', dataService, acworkdaydomain, acworkdayservice, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default AcWorkDayStateController;