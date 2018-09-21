// LINT_TAG 73FBEF3DD0BF9106CDAC1D35C551A46A37FCC048B782415260D9C9D106DF397D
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