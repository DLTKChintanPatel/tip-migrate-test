// LINT_TAG DB1C963EAF4AABC5FBDAAB2DD58D575FBF63A581A6A54CA608DDD5A878E88510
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