// LINT_TAG E1A3028257219FDCB5816C76F1E9AB6A11EBB3372AA42E34AB94AACFBB2CA771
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