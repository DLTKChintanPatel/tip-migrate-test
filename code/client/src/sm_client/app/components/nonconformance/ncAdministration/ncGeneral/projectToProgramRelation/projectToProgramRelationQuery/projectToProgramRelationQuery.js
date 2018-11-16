// LINT_TAG D95EA3543221E6B6EF42FB1DFE7639D68426F0BCBE863A6F517C087C0C9D0AB5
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