// LINT_TAG D016FAD19349A4D21D480240EEB1A95CD22F315FC14FA0BC163076A481D1AC44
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