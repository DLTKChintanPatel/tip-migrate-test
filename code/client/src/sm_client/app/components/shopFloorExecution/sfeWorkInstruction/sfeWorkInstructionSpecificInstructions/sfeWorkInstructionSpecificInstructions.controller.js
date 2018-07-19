'use strict';
import sfeWorkInstruction from '../sfeWorkInstruction.controller';
import $log from 'hlog';

class sfeWorkInstructionSpecificInstructionsController extends sfeWorkInstruction {
    constructor ( dataService, shopfloorexecutiondomain, sfeWorkInstructionSpecificInstructionsservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( dataService, shopfloorexecutiondomain, sfeWorkInstructionSpecificInstructionsservice, $state,$stateParams, $q, $scope, $timeout );
        this.domain = shopfloorexecutiondomain;
        this.Scope = $scope.vm;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

    }


}

export default sfeWorkInstructionSpecificInstructionsController;