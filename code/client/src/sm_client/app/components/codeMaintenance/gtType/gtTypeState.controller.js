'use strict';
import $log from 'hlog';
import GTTypeController from './gttype.controller';

//Place any required functionality for gttype state in GTTypeController, not here. 
class GTTypeStateController extends GTTypeController{
      constructor(dataService, gttypedomain,gttypeservice, $state, $stateParams, $q, $scope, $timeout){
        super('gttype', dataService, gttypedomain,gttypeservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default GTTypeStateController;