// LINT_TAG 4759225734E6B5E466D26E9F757D59DBD1934EC1F1CFAFA4F98049695151A9CA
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