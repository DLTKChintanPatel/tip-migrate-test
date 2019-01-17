// LINT_TAG 6E9C889B6545E5AFC5FB592A605F6C8C7B39DF6B47FC0C2FA50A2F60A79E2437
'use strict';
import $log from 'hlog';
import DMCategoryController from './dmCategory.controller';

class DMCategoryStateController extends DMCategoryController{
      constructor(dataService, dmcategorydomain, dmcategoryservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('dmcategory', dataService, dmcategorydomain, dmcategoryservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default DMCategoryStateController;