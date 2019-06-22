// LINT_TAG 9BBB5A63C309A8AA433120892BEF2968BE41C893215672EC39F817392330002E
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