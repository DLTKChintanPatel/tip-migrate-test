// LINT_TAG C6D5E4E908A107C3DA3353E3786D0653642E653D9350B4D3382D8B6C421789F9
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