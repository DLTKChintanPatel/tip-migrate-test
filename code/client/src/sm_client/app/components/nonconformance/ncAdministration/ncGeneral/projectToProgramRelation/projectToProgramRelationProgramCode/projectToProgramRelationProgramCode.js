// LINT_TAG A1D43AB20FD03F2E5B18700B13CA2D82C8A08119F0B55D3C926B98297B50BF28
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