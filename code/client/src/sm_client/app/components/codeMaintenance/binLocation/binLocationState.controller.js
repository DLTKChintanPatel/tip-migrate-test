'use strict';
import $log from 'hlog';
import BinLocationController from './BinLocation.controller';

class BinLocationStateController extends BinLocationController{
      constructor(dataService, binlocationdomain, binlocationservice, $state, $stateParams, $q, $scope, $timeout){
        super('binlocation', dataService, binlocationdomain, binlocationservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default BinLocationStateController;