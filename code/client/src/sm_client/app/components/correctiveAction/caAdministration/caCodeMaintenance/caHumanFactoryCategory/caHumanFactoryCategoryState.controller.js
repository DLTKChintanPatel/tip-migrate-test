// LINT_TAG E10E26FEDCD2FAE6DCF83C37AB4ACAF9381EAC13373BCE536012882E03995D89
'use strict';
import $log from 'hlog';
import CAHumanFactoryCategoryController from './caHumanFactoryCategory.controller';

class CAHumanFactoryCategoryStateController extends CAHumanFactoryCategoryController{
      constructor(dataService, cahumanfactorycategorydomain, cahumanfactorycategoryservice, $state, $stateParams, $q, $scope, $timeout){
        super('cahumanfactorycategory', dataService, cahumanfactorycategorydomain, cahumanfactorycategoryservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default CAHumanFactoryCategoryStateController;