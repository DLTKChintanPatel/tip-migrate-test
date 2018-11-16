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