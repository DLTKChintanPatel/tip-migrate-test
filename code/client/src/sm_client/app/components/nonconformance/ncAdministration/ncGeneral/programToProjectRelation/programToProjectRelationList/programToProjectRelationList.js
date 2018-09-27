// LINT_TAG D3D17C0B4C75D4654CDB48D1492BCAFA086A2E06B8194EDF051665D96304FBEE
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