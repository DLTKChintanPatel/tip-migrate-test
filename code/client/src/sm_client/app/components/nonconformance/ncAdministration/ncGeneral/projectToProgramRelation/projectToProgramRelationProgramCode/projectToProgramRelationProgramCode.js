// LINT_TAG D0C409B4B1536393FC9D7F1C809E5012FD0D2D3718E6D20EE149B06AFAB607B9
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