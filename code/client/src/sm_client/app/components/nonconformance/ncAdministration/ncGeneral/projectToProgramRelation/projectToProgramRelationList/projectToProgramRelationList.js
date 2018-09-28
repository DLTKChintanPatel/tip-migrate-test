// LINT_TAG E998276850B2DDA573511F41899211560EE496401CF5712D0B7A7756EBE48F51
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