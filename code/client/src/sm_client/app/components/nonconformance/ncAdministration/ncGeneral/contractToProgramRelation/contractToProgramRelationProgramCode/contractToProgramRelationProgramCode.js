// LINT_TAG 3E032CC977431F0041BE65F9EFCE9FD96C3E7591E539CFD31B6495941C3A1EC6
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import contractToProgramRelationProgramCodeComponent from './contractToProgramRelationProgramCode.component';
import contractToProgramRelationProgramCodeService from './contractToProgramRelationProgramCode.svc';
import ProgramFindForm from '../../../../../common/programFindForm/programFindForm';

let contracttoprogramrelationprogramcode = angular.module( 'contracttoprogramrelationprogramcode', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.contracttoprogramrelation.contracttoprogramrelationprogramcode', {
                //"abstract": true,
                "url":      '/contracttoprogramrelationprogramcode',
                "template": '<contracttoprogramrelationprogramcode></contracttoprogramrelationprogramcode>'
            } );
    } )
    .directive( 'contracttoprogramrelationprogramcode', contractToProgramRelationProgramCodeComponent )
    .factory( 'contractToProgramRelationProgramCodeService', contractToProgramRelationProgramCodeService.factory );
export default contracttoprogramrelationprogramcode;