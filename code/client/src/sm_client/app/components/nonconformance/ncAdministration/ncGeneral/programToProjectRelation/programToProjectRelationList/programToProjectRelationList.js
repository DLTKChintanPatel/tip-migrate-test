// LINT_TAG 672434C409927D794A2CB2D4891E0E783C55E034008E94D4FDE9EF7265BBFBAC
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