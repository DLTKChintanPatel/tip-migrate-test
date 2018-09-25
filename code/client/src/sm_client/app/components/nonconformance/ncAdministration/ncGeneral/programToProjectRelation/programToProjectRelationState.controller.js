// LINT_TAG B004A050FD2FB5FE30F614E8206F251258AAFC1C6FA8C71CD3B01666CD6C15C6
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