// LINT_TAG 89CB0613460C299565CC3B1928D5488E92B5F4B3115D194B51FEADC0C67047C1
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import contractToLocationRelationComponent from './contractToLocationRelation.component.js';
import contractToLocationRelationDomain from './contractToLocationRelation.domain';
import contractToLocationRelationService from './contractToLocationRelation.svc';
import 'angular-ui-sortable';
import contractToLocationRelationQuery from './contractToLocationRelationQuery/contractToLocationRelationQuery';
import contractToLocationRelationList from './contractToLocationRelationList/contractToLocationRelationList';
import contractToLocationRelationLocationCode from './contractToLocationRelationLocationCode/contractToLocationRelationLocationCode';



let contractToLocationRelation = angular.module( 'app.contracttolocationrelation', [
    'ui.router',
    'ui.bootstrap',
    contractToLocationRelationList.name,
    contractToLocationRelationQuery.name,
    contractToLocationRelationLocationCode.name
    
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.contracttolocationrelation', {
                "abstract": true,
                "url":      '/contracttolocationrelation',
                "template": '<contracttolocationrelation></contracttolocationrelation>'
            } );
    } )
    .directive( 'contracttolocationrelation', contractToLocationRelationComponent )
    .factory( 'contracttolocationrelationdomain', contractToLocationRelationDomain.factory )
    .factory( 'contracttolocationrelationservice', contractToLocationRelationService.factory );
export default contractToLocationRelation;