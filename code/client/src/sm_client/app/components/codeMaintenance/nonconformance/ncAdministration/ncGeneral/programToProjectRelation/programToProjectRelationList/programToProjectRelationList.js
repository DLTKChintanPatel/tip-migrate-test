// LINT_TAG F1808E2BE7DA2E61B0964D0C68277F711ADD5B4962BAC6C6C098842078D386C3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import programToProjectRelationListComponent from './programToProjectRelationList.component';
import programToProjectRelationListService from './programToProjectRelationList.svc';

let programtoprojectrelationlist = angular.module( 'programtoprojectrelationlist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.programtoprojectrelation.programtoprojectrelationlist', {
                //"abstract": true,
                "url":      '/programtoprojectrelationlist',
                "template": '<programtoprojectrelationlist></programtoprojectrelationlist>'
            } );
    } )
    .directive( 'programtoprojectrelationlist', programToProjectRelationListComponent )
    .factory( 'programToProjectRelationListService', programToProjectRelationListService.factory );
export default programtoprojectrelationlist;