// LINT_TAG 42D4DD52632D86194676FC149FA47D6F0737736FF8C09753E7500C65317D67AE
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