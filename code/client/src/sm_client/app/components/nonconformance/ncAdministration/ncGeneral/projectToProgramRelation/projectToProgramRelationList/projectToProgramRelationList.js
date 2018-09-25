// LINT_TAG 26005D2F63C69A8044DF3833FF0A1D5482ED48A532133D750278C2B212E5F200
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