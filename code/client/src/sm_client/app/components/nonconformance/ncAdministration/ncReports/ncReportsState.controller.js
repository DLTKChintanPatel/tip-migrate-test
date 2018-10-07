// LINT_TAG 709C2F06D389736F75305D3D440EB34A43B8B8A5A3C8CF03C5954237B53B6C03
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