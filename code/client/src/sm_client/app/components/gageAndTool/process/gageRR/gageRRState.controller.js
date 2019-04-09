// LINT_TAG 41CA28F91F73552EDB14C5FF574D3462016E0DAA11C5256EE49C4493BDBE2AE1
'use strict';
import $log from 'hlog';
import GageRRController from './gageRR.controller';

class GageRRStateController extends GageRRController{
      constructor(dataService, gagerrdomain, gagerrservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('gageRR', dataService, gagerrdomain, gagerrservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }   
    
    activate() {
        super.activate();        
    }    
}

export default GageRRStateController;
