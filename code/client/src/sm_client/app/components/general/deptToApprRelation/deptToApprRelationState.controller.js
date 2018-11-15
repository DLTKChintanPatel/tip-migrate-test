// LINT_TAG 3DEE2C61AB84FFCC47C323597ABA0B77ECB0D1428343F8435D25E6FB04C8515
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