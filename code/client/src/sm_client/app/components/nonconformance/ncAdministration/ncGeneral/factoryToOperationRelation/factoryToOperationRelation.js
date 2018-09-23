// LINT_TAG A28CD712592B0C7704AB753024C6D1036E07E5698F4E9F862B03921D91EC243F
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