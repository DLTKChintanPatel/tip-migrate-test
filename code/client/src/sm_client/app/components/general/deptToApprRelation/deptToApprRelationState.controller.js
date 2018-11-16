// LINT_TAG 8BEC1DCA671B22349BA855C80EBD70EC8EEFFDFEEF0F65073BF0AD552BCE0AFE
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