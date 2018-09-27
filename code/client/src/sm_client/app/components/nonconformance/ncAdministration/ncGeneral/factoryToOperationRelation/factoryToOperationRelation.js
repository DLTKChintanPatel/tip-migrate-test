// LINT_TAG A3025B65E3678C4C8B15200CABE08FE4074A1593CAAEFC476C07C50F2D55C4B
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