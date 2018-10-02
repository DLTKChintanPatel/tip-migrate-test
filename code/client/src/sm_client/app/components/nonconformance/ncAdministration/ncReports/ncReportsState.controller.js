// LINT_TAG B9AC08280DAAB15C7AAD557C5D71C64C9233D025E382DC0AEA5379C3AD747BAF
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