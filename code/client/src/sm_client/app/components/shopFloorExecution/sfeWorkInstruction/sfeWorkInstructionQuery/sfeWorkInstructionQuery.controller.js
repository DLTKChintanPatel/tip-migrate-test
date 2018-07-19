'use strict';
import sfeWorkInstruction from '../sfeWorkInstruction.controller';
import $log from 'hlog';

class sfeWorkInstructionQueryController extends sfeWorkInstruction {
    constructor ( dataService, shopfloorexecutiondomain, sfeWorkInstructionQueryservice, $state, $stateParams, $q, $scope, $location, $timeout ) {
        super(dataService, shopfloorexecutiondomain, sfeWorkInstructionQueryservice, $state, $stateParams, $q, $scope, $timeout);
        
        this.domain = shopfloorexecutiondomain;
        this.Scope = $scope.vm;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        if(!this.domain.queryType){
            this.domain.queryType = "routing"; 
        }

        

    }


}

export default sfeWorkInstructionQueryController;