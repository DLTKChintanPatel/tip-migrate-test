// LINT_TAG DAB5E8214B54B5EBC619F4DF19449350704C9A4D085A001F34915A333F91518F
'use strict';
import $log from 'hlog';
import GageRRAnalysisController from './gageRRAnalysis.controller';

class GageRRAnalysisStateController extends GageRRAnalysisController{
      constructor(dataService, gagerranalysisdomain, gagerranalysisservice, $state, $stateParams, $q, $scope){
        super('gageRRAnalysis', dataService, gagerranalysisdomain, gagerranalysisservice, $state, $stateParams, $q, $scope);
        this.scope = $scope;
        this.activate();
    }   
    
    activate() {
        super.activate();        
    }    
}

export default GageRRAnalysisStateController;
