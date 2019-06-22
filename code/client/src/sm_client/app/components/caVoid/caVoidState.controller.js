// LINT_TAG A579F5C236C089F7A947B12AAF59F5930FC8D89EF94EE2A751912274C68C5914
'use strict';
import $log from 'hlog';
import CaVoidController from './caVoid.controller';

class CaVoidStateController extends CaVoidController{
      constructor(dataService, cavoiddomain,cavoidservice, $state, $stateParams, $q, $scope, $timeout){
        super('caVoid', dataService, cavoiddomain,cavoidservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default CaVoidStateController;