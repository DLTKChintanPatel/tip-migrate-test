// LINT_TAG 1FBA671643001D5559A8AE7E27FF21DEC34141464E3431588B5E8FA203800843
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