// LINT_TAG 757E29956D4A9B2AD19BF25AA090FC68203D02417D613A7A9CB00B53563C3575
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