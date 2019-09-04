// LINT_TAG EB15541D3E14C6EE8ADFE20EA82E7481ADE07E0FC39FA10F5F552101AD2F515B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import traceableResultComponent from './traceableResult.component';
import traceableResultService from './traceableResult.svc';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';
import LinkedNcCreationPrompt from '../../../common/linkedNcCreationPrompt/linkedNcCreationPrompt';

let RITraceableResult = angular.module('RITraceableResult', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    infoDrilldownForm.name,
    LinkedNcCreationPrompt.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.receivinginspection.traceableresult', {
                "url":      '/traceableresult',
                "template": '<traceableresult></traceableresult>',
                "params":   {
                    "ncsn": null,
                },
            });
    })
    .directive('traceableresult', traceableResultComponent)
    .factory('traceableResultService', traceableResultService.factory);

export default RITraceableResult;