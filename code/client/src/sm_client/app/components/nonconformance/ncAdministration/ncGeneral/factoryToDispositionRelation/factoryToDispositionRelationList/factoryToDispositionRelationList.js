// LINT_TAG 2B96B33A268937F73CD78809F9DB980E086BD5FE58DC69837BAE1CFA7170F15B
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