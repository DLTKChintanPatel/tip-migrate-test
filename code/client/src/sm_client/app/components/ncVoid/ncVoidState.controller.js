'use strict';
import $log from 'hlog';
import NcVoidController from './ncVoid.controller';

class NcVoidStateController extends NcVoidController{
      constructor(dataService, ncvoiddomain,ncvoidservice, $state, $stateParams, $q, $scope, $timeout){
        super('ncVoid', dataService, ncvoiddomain,ncvoidservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default NcVoidStateController;