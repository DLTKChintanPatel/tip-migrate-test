// LINT_TAG B15CCFE96DFBEAADCB4B70ECB183AD24A19E91BFA96155FE7CA2E8F95DF21347
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import factoryToDispositionRelationResultComponent from './factoryToDispositionRelationResult.component';
import factoryToDispositionRelationResultService from './factoryToDispositionRelationResult.svc';
import OperationFindForm from '../../../../../common/operationFindForm/operationFindForm';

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