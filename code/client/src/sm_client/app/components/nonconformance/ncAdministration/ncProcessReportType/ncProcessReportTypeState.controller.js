// LINT_TAG 4C34D5A76F5CF649A3D443FB17CAEFD42CF8954056C915C434908B03B02460E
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