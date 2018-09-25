// LINT_TAG 44ECAC2D3322AE6426431D8DE2DE5614BA1BC5A8A57F928F7F34A4F8919C7980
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