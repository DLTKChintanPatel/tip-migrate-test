// LINT_TAG CA13DC18463985992F10F55EECF3FB7080E9595899454B1B6FC61A57842D203F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import factoryToDispositionRelationResultComponent from './factoryToDispositionRelationResult.component';
import factoryToDispositionRelationResultService from './factoryToDispositionRelationResult.svc';
import StandardDispositionFindForm from '../../../../../common/standardDispositionFindForm/standardDispositionFindForm.controller';

let factorytodispositionrelationresult = angular.module( 'factorytodispositionrelationresult', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.factorytodispositionrelation.factorytodispositionrelationresult', {
                //"abstract": true,
                "url":      '/factorytodispositionrelationresult',
                "template": '<factorytodispositionrelationresult></factorytodispositionrelationresult>'
            } );
    } )
    .directive( 'factorytodispositionrelationresult', factoryToDispositionRelationResultComponent )
    .factory( 'factoryToDispositionRelationResultService', factoryToDispositionRelationResultService.factory );
export default factorytodispositionrelationresult;