// LINT_TAG 58BBF5D429B7FCA7A0515ADFB10B5FE5975DC49BFDF5EF45B08A99E8917668D7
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