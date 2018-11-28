// LINT_TAG 2D1D31E1A641FF4F4A1E99459012418D507DAA23582101EDECE7D2BB877CEDA5
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import projectToProgramRelationQueryComponent from './projectToProgramRelationQuery.component';
import projectToProgramRelationQueryService from './projectToProgramRelationQuery.svc';
import ProjectFindForm from '../../../../../common/projectFindForm/projectFindForm';

let projecttoprogramrelationquery = angular.module( 'projecttoprogramrelationquery', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.projecttoprogramrelation.projecttoprogramrelationquery', {
                //"abstract": true,
                "url":      '/projecttoprogramrelationquery',
                "template": '<projecttoprogramrelationquery></projecttoprogramrelationquery>'
            } );
    } )
    .directive( 'projecttoprogramrelationquery', projectToProgramRelationQueryComponent )
    .factory( 'projectToProgramRelationQueryService', projectToProgramRelationQueryService.factory );
export default projecttoprogramrelationquery;