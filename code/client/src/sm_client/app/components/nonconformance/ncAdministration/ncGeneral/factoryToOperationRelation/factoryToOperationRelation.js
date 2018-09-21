// LINT_TAG D60B1F6783EDF1B4245EF4D13E0132E43D24D992E6A647CE7E161952D87678FD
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