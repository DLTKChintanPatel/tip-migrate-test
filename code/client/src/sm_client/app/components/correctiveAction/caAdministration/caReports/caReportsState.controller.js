// LINT_TAG 720705147F7F2548307DD26E159EA79F00D70B12682A903F68E0760744125552
'use strict';
import CaReportsController from './caReports.controller';

class CaReportsStateController extends CaReportsController{
      constructor(dataService, careportsdomain,careportsservice, $state, $stateParams, $q, $scope, $timeout){
        super('caReports', dataService, careportsdomain,careportsservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default CaReportsStateController;
