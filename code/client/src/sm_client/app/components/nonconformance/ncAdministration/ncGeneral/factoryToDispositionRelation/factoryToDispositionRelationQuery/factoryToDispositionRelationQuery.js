// LINT_TAG CDB3E1047E1465D73226F622AF78B956B78B9DF4166364E5AE20832AAF0B4442
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import factoryToDispositionRelationQueryComponent from './factoryToDispositionRelationQuery.component';
import factoryToDispositionRelationQueryService from './factoryToDispositionRelationQuery.svc';
import FactoryFindForm from '../../../../../common/factoryFindForm/factoryFindForm';

let factorytodispositionrelationquery = angular.module( 'factorytodispositionrelationquery', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.factorytodispositionrelation.factorytodispositionrelationquery', {
                //"abstract": true,
                "url":      '/factorytodispositionrelationquery',
                "template": '<factorytodispositionrelationquery></factorytodispositionrelationquery>'
            } );
    } )
    .directive( 'factorytodispositionrelationquery', factoryToDispositionRelationQueryComponent )
    .factory( 'factoryToDispositionRelationQueryService', factoryToDispositionRelationQueryService.factory );
export default factorytodispositionrelationquery;