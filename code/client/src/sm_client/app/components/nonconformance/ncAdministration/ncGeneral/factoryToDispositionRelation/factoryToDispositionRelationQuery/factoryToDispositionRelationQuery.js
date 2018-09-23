// LINT_TAG 73FBEF3DD0BF9106CDAC1D35C551A46A37FCC048B782415260D9C9D106DF397D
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