// LINT_TAG 97A53643B18C7126C735BACA039888B6D86795440D89B62F456F36D6A5382874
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