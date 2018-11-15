// LINT_TAG D88D77284D941A32AEBB482C3FC28321F71F153B4185E7BA21EC84B60F2AA7C4
'use strict';
import $log from 'hlog';
import DMCategoryController from './dmCategory.controller';

class DMCategoryStateController extends DMCategoryController{
      constructor(dataService, dmcategorydomain, dmcategoryservice, $state, $stateParams, $q, $scope, $timeout){
        super('dmcategory', dataService, dmcategorydomain, dmcategoryservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default DMCategoryStateController;