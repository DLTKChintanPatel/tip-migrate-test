// LINT_TAG 20499100C42F93E6A89AB03E01BB1273855C90649117599AA7263AA68B3BE9F8
'use strict';
import $log from 'hlog';
import ProgramToProjectRelationController from './programToProjectRelation.controller';

class ProgramToProjectRelationStateController extends ProgramToProjectRelationController{
      constructor(dataService, programtoprojectrelationdomain,programtoprojectrelationservice, $state, $stateParams, $q, $scope, $timeout){
        super('programToProjectRelation', dataService, programtoprojectrelationdomain,programtoprojectrelationservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default ProgramToProjectRelationStateController;