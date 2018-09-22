// LINT_TAG 528808CAAC3ACA7102692769FB1C05FDE25BF2A671459094F0A741D21ADA4EC7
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