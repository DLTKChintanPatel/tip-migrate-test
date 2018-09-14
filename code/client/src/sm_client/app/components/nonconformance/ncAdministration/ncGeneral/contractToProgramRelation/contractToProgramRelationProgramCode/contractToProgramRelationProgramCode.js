// LINT_TAG B3F61AFE4816BD942493B1D28759F4B3FC871D9847E11339ECDB701318397693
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