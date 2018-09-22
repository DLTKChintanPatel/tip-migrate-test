// LINT_TAG 12A637A162175F75A2C8A1798A825C5CAAF912D65629AA453C30EE3E7B1F5089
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