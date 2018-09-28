// LINT_TAG 52613BB6F377E1DFF1C3F43EBE3A0BD28B5AED12A509BC3E1C6F936F26C1B250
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