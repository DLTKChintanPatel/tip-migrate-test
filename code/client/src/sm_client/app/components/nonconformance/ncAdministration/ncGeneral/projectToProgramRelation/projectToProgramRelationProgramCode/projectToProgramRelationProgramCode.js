// LINT_TAG 239EF2EC59F2D47C95705C2C7EAC815478313A744A3F9409BF47546BE14CF821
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