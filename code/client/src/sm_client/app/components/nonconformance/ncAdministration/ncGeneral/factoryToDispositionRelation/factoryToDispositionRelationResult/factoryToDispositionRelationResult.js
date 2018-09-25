// LINT_TAG F4D9F1F3A446672AE0F6D242DEE94F901A3154900B43B316BE71057933D74E11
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