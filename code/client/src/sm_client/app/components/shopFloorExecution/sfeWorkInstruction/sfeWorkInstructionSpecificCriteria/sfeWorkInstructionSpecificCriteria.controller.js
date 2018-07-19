'use strict';
import sfeWorkInstruction from '../sfeWorkInstruction.controller';
import $log from 'hlog';

class sfeWorkInstructionSpecificCriteriaController extends sfeWorkInstruction {
    constructor ( dataService, shopfloorexecutiondomain, sfeWorkInstructionSpecificCriteriaservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( dataService, shopfloorexecutiondomain, sfeWorkInstructionSpecificCriteriaservice, $state,$stateParams, $q, $scope, $timeout );
        this.domain = shopfloorexecutiondomain;
        this.Scope = $scope.vm;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

    }


}

export default sfeWorkInstructionSpecificCriteriaController;