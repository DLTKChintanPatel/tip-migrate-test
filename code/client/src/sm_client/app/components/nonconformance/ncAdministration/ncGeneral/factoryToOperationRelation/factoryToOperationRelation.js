// LINT_TAG 829066A31C8A2E95BF8F77C352463A5C405F02A9C390D7B4953283805DD05E91
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import factoryToOperationRelationComponent from './factoryToOperationRelation.component.js';
import factoryToOperationRelationDomain from './factoryToOperationRelation.domain';
import factoryToOperationRelationService from './factoryToOperationRelation.svc';
import 'angular-ui-sortable';
import factoryToOperationRelationQuery from './factoryToOperationRelationQuery/factoryToOperationRelationQuery';
import factoryToOperationRelationList from './factoryToOperationRelationList/factoryToOperationRelationList';
import factoryToOperationRelationOperationCode from './factoryToOperationRelationOperationCode/factoryToOperationRelationOperationCode';



let factoryToOperationRelation = angular.module( 'app.factorytooperationrelation', [
    'ui.router',
    'ui.bootstrap',
    factoryToOperationRelationList.name,
    factoryToOperationRelationQuery.name,
    factoryToOperationRelationOperationCode.name
    
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.factorytooperationrelation', {
                "abstract": true,
                "url":      '/factorytooperationrelation',
                "template": '<factorytooperationrelation></factorytooperationrelation>'
            } );
    } )
    .directive( 'factorytooperationrelation', factoryToOperationRelationComponent )
    .factory( 'factorytooperationrelationdomain', factoryToOperationRelationDomain.factory )
    .factory( 'factorytooperationrelationservice', factoryToOperationRelationService.factory );
export default factoryToOperationRelation;