// LINT_TAG 8F2138B53D883680ABF618AAC7082085688F331246E9F68858C774C39780DCEC
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import factoryToDispositionRelationListComponent from './factoryToDispositionRelationList.component';
import factoryToDispositionRelationListService from './factoryToDispositionRelationList.svc';

let factorytodispositionrelationlist = angular.module( 'factorytodispositionrelationlist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.factorytodispositionrelation.factorytodispositionrelationlist', {
                //"abstract": true,
                "url":      '/factorytodispositionrelationlist',
                "template": '<factorytodispositionrelationlist></factorytodispositionrelationlist>'
            } );
    } )
    .directive( 'factorytodispositionrelationlist', factoryToDispositionRelationListComponent )
    .factory( 'factoryToDispositionRelationListService', factoryToDispositionRelationListService.factory );
export default factorytodispositionrelationlist;