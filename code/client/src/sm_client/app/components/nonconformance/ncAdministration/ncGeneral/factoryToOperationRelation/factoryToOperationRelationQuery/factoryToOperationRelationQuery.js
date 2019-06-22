// LINT_TAG 6F66E80AFDBE188C08CE0ED3E94D8CC486698B7680D77F45B73CB229499C386B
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