// LINT_TAG A4DA0E9631CAFD39A8DC9EE01C1323E0CFD17C1B1972D1F9952BA2F6223C262C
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