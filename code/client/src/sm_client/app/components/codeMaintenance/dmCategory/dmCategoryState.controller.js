// LINT_TAG 84D4AF8AE1788FE89AB457C75776018AD0F1BAB038A0A1E0882F9967EFEB1897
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