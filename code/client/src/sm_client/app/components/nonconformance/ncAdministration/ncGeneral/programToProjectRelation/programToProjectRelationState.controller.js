// LINT_TAG D433D592853AC8CAA36F837FB8BC545DC517DAFEC1D09AA58B0A7814772DB86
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