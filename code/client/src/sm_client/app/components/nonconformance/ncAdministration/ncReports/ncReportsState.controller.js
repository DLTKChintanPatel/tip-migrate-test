// LINT_TAG F9EFBEBF4D4102AF4294E7CA33CD3630CDB0D913A593320E09221E56211606D5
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