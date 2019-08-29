// LINT_TAG B53CC4EAE640E9E9C81574375CDA4C1E42969A9722768F1DF291D3E67D19284F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import nonTraceableResultComponent from './nonTraceableResult.component';
import nonTraceableResultService from './nonTraceableResult.svc';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';
import LinkedNcCreationPrompt from '../../../common/linkedNcCreationPrompt/linkedNcCreationPrompt';

let RINonTraceableResult = angular.module('RINonTraceableResult', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    infoDrilldownForm.name,
    LinkedNcCreationPrompt.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.receivinginspection.nontraceableresult', {
                "url":      '/nontraceableresult',
                "template": '<nontraceableresult></nontraceableresult>',
                "params": {
                    "ncsn": null,
                },
            });
    })
    .directive('nontraceableresult', nonTraceableResultComponent)
    .factory('nonTraceableResultService', nonTraceableResultService.factory);

export default RINonTraceableResult;