// LINT_TAG 87AE44DE9AC693C95383B7DA8132A39962271B9FC7AEDB26CFB53B069D0A5D9E
'use strict';
import $log from 'hlog';
import CACategoryController from './caCategory.controller';

class CACategoryStateController extends CACategoryController{
      constructor(dataService, cacategorydomain, cacategoryservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('cacategory', dataService, cacategorydomain, cacategoryservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default CACategoryStateController;