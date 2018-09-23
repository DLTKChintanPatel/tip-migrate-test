// LINT_TAG 38BCBC26375ACFE5CD9883A32C14D215CA2E009D4D254BACCAC2F697A833B900
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import projectToProgramRelationProgramCodeComponent from './projectToProgramRelationProgramCode.component';
import projectToProgramRelationProgramCodeService from './projectToProgramRelationProgramCode.svc';
import ProgramFindForm from '../../../../../common/programFindForm/programFindForm';

let projecttoprogramrelationprogramcode = angular.module( 'projecttoprogramrelationprogramcode', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.projecttoprogramrelation.projecttoprogramrelationprogramcode', {
                //"abstract": true,
                "url":      '/projecttoprogramrelationprogramcode',
                "template": '<projecttoprogramrelationprogramcode></projecttoprogramrelationprogramcode>'
            } );
    } )
    .directive( 'projecttoprogramrelationprogramcode', projectToProgramRelationProgramCodeComponent )
    .factory( 'projectToProgramRelationProgramCodeService', projectToProgramRelationProgramCodeService.factory );
export default projecttoprogramrelationprogramcode;