// LINT_TAG 516C1EBB23ADC5C3E15118343F8A5B0EAF1312E33534D189F1F55A4866959770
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