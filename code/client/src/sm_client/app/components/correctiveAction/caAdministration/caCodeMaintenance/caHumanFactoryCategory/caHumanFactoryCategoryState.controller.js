// LINT_TAG 58F32C09A929A1CA398BC9EDFA2DAE26BB268CC4684094D07E734E6C9506651D
'use strict';
import $log from 'hlog';
import CAHumanFactoryCategoryController from './caHumanFactoryCategory.controller';

class CAHumanFactoryCategoryStateController extends CAHumanFactoryCategoryController{
      constructor(dataService, cahumanfactorycategorydomain, cahumanfactorycategoryservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('cahumanfactorycategory', dataService, cahumanfactorycategorydomain, cahumanfactorycategoryservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default CAHumanFactoryCategoryStateController;