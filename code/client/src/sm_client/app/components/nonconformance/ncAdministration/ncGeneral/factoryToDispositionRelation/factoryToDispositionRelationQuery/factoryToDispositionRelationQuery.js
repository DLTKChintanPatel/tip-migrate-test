// LINT_TAG 310D0792A4A8C0DFACED5024CFE897BA8FEFEA0645AE3FC37AD93081F5255E64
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