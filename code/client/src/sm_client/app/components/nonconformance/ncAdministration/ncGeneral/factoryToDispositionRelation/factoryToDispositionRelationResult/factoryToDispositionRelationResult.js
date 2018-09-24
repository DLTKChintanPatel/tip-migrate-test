// LINT_TAG 9875FADE754A9CDEA7FAE6DA3703848D107AA387CBCA9C3B72A7A49A6DFCBB7D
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