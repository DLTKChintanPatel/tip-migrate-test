// LINT_TAG E10E26FEDCD2FAE6DCF83C37AB4ACAF9381EAC13373BCE536012882E03995D89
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