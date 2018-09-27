// LINT_TAG DCE6CF357FEAEF43F4F1A41F34C519BBA2748903BDB983B6E9E3665AFCA2D100
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import factoryToDispositionRelationResultComponent from './factoryToDispositionRelationResult.component';
import factoryToDispositionRelationResultService from './factoryToDispositionRelationResult.svc';
import standardDispositionFindForm from '../../../../../common/standardDispositionFindForm/standardDispositionFindForm';

let factorytodispositionrelationresult = angular.module( 'factorytodispositionrelationresult', [
    'ui.router',
    'ui.bootstrap', 'standarddispositionfindform'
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