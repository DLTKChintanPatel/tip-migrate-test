// LINT_TAG 340B0CD86DFA479C61089BB2E3EACA7186485854E62049F8F32DFB8EAB697441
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