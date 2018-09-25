// LINT_TAG 2EB0952559AA9F922427917F29347BB25FAE413F73AA24733DB5F088D7145A82
'use strict';
import NcReportsController from './ncReports.controller';

class NcReportsStateController extends NcReportsController{
      constructor(dataService, ncreportsdomain,ncreportsservice, $state, $stateParams, $q, $scope, $timeout){
        super('ncReports', dataService, ncreportsdomain,ncreportsservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default NcReportsStateController;