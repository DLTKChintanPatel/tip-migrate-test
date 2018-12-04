'use strict';
import $log from 'hlog';
import NcTypeSetupController from './dmtype.controller';

//Place any required functionality for ncTypeSetup state in NcTypeSetupController, not here. 
class NcTypeSetupStateController extends NcTypeSetupController{
      constructor(dataService, dmtypedomain,dmtypeservice, $state, $stateParams, $q, $scope, $timeout){
        super('dmtype', dataService, dmtypedomain,dmtypeservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default NcTypeSetupStateController;