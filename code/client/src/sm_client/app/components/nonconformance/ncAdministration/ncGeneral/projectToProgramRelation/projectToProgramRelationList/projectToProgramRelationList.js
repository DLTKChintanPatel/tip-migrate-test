// LINT_TAG 870F88922731EA25AAB021B415E2CCCFB012A380CDB0CCCB30491BA5B4A795CC
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import projectToProgramRelationListComponent from './projectToProgramRelationList.component';
import projectToProgramRelationListService from './projectToProgramRelationList.svc';

let projecttoprogramrelationlist = angular.module( 'projecttoprogramrelationlist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.projecttoprogramrelation.projecttoprogramrelationlist', {
                //"abstract": true,
                "url":      '/projecttoprogramrelationlist',
                "template": '<projecttoprogramrelationlist></projecttoprogramrelationlist>'
            } );
    } )
    .directive( 'projecttoprogramrelationlist', projectToProgramRelationListComponent )
    .factory( 'projectToProgramRelationListService', projectToProgramRelationListService.factory );
export default projecttoprogramrelationlist;