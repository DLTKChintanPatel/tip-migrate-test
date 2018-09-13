// LINT_TAG CA90A487D71B2E788622D647F87B361B62BE34E6D0913656427C2F440CC90CF4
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