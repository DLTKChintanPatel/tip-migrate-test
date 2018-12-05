'use strict';
import $log from 'hlog';
import DMTypeController from './dmtype.controller';

//Place any required functionality for dmtypeSetup state in DMTypeController, not here. 
class DMTypeStateController extends DMTypeController{
      constructor(dataService, dmtypedomain,dmtypeservice, $state, $stateParams, $q, $scope, $timeout){
        super('dmtype', dataService, dmtypedomain,dmtypeservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default DMTypeStateController;