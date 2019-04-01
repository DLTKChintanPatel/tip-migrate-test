// LINT_TAG 8AE1E51CC0781BAE97A86F00B17B5671C6A88C21F6ACB1456B2D487845577B7A
'use strict';
import $log from 'hlog';
import GTTypeController from './gttype.controller';

//Place any required functionality for gttype state in GTTypeController, not here. 
class GTTypeStateController extends GTTypeController{
      constructor(dataService, gttypedomain,gttypeservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('gttype', dataService, gttypedomain,gttypeservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default GTTypeStateController;