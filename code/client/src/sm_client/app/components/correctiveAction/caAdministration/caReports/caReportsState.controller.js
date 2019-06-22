// LINT_TAG 8F655ADD2F892169878C3AC948D9BC81AF7DC187045EDDE411859CF1CDF8C77F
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
