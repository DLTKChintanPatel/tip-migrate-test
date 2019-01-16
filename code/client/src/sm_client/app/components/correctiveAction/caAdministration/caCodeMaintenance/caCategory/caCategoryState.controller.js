// LINT_TAG 6F46331CDA3DA5ACC46FC0B12136DF0D2882B6B02C0107A4372992E439131373
'use strict';
import $log from 'hlog';
import CACategoryController from './caCategory.controller';

class CACategoryStateController extends CACategoryController{
      constructor(dataService, cacategorydomain, cacategoryservice, $state, $stateParams, $q, $scope, $timeout){
        super('cacategory', dataService, cacategorydomain, cacategoryservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default CACategoryStateController;