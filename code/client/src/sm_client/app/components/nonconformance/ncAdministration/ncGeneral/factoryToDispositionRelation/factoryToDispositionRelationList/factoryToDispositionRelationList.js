// LINT_TAG 654411035CBE2AF206AF64423906C27C76DD12099694D6DE7C9886A5EA68A04B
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