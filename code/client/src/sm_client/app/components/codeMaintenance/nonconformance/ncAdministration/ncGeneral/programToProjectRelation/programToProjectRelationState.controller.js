// LINT_TAG 7C3D2B9496B9BF50624FDA67E745AC7F7BC96FA5F1D7837704ABB974F8CC9A3A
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