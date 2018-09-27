// LINT_TAG 4AC4540356B749F571B8202C59B6052DC60233A46F7CDAB67C188972F5AD8190
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import factoryToOperationRelationQueryComponent from './factoryToOperationRelationQuery.component';
import factoryToOperationRelationQueryService from './factoryToOperationRelationQuery.svc';
import FactoryFindForm from '../../../../../common/factoryFindForm/factoryFindForm';

let factorytooperationrelationquery = angular.module( 'factorytooperationrelationquery', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.factorytooperationrelation.factorytooperationrelationquery', {
                //"abstract": true,
                "url":      '/factorytooperationrelationquery',
                "template": '<factorytooperationrelationquery></factorytooperationrelationquery>'
            } );
    } )
    .directive( 'factorytooperationrelationquery', factoryToOperationRelationQueryComponent )
    .factory( 'factoryToOperationRelationQueryService', factoryToOperationRelationQueryService.factory );
export default factorytooperationrelationquery;