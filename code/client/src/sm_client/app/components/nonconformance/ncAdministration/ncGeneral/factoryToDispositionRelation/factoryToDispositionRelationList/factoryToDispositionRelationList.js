// LINT_TAG 7BB4D620E59326F8ECAEA8AB9F9F95B06965BF902F70547026529D83DFE3FD94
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