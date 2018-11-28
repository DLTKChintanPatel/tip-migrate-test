// LINT_TAG E9ADDECFA78FFE4DF4E4EBD968505BAD4B898982E607F8DCA2A7279878E01018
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