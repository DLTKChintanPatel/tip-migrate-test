// LINT_TAG EB4B2CAFFD9E066AA5461580A5BC6397BEA375E807B7B47B9087868B394CC0DE
'use strict';
import NcProcessReportTypeController from './ncProcessReportType.controller';

class NcProcessReportTypeStateController extends NcProcessReportTypeController{
      constructor(dataService, ncprocessreporttypedomain,ncprocessreporttypeservice, $state, $stateParams, $q, $scope, $timeout){
        super('ncProcessReportType', dataService, ncprocessreporttypedomain,ncprocessreporttypeservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default NcProcessReportTypeStateController;