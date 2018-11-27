// LINT_TAG FE5FA84681082580745163BBBC9F7AD62FBA1037EB240B048140A9925FAAAE41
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