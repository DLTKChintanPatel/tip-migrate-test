// LINT_TAG 39C8B72E98C8165E2EC44DB6EF3D67727074D122E2918005A256E27C7B2CED0
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import factoryToDispositionRelationComponent from './factoryToDispositionRelation.component.js';
import factoryToDispositionRelationDomain from './factoryToDispositionRelation.domain';
import factoryToDispositionRelationService from './factoryToDispositionRelation.svc';
import 'angular-ui-sortable';
import factoryToDispositionRelationQuery from './factoryToDispositionRelationQuery/factoryToDispositionRelationQuery';
import factoryToDispositionRelationList from './factoryToDispositionRelationList/factoryToDispositionRelationList';
import factoryToDispositionRelationResult from './factoryToDispositionRelationResult/factoryToDispositionRelationResult';



let factoryToDispositionRelation = angular.module( 'app.factorytodispositionrelation', [
    'ui.router',
    'ui.bootstrap',
    factoryToDispositionRelationList.name,
    factoryToDispositionRelationQuery.name,
    factoryToDispositionRelationResult.name
    
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.factorytodispositionrelation', {
                "abstract": true,
                "url":      '/factorytodispositionrelation',
                "template": '<factorytodispositionrelation></factorytodispositionrelation>'
            } );
    } )
    .directive( 'factorytodispositionrelation', factoryToDispositionRelationComponent )
    .factory( 'factorytodispositionrelationdomain', factoryToDispositionRelationDomain.factory )
    .factory( 'factorytodispositionrelationservice', factoryToDispositionRelationService.factory );
export default factoryToDispositionRelation;