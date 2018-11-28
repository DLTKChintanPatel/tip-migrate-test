// LINT_TAG 5D8FF81EA6F0CEC49F711F8E5BF932B018DB659D80514D17EEF195E04777CE21
'use strict';
import $log from 'hlog';
import NcTypeSetupController from './nctypesetup.controller';

//Place any required functionality for ncTypeSetup state in NcTypeSetupController, not here. 
class NcTypeSetupStateController extends NcTypeSetupController{
      constructor(dataService, nctypesetupdomain,nctypesetupservice, $state, $stateParams, $q, $scope, $timeout){
        super('nctypesetup', dataService, nctypesetupdomain,nctypesetupservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default NcTypeSetupStateController;