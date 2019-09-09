// LINT_TAG 40D9521E13571D61B2B6801CA46F06DF3F4AC23BF437CA0B127ED77392854E46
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
                "params":   {
                    "ncsn": null,
                },
            });
    })
    .directive('nontraceableresult', nonTraceableResultComponent)
    .factory('nonTraceableResultService', nonTraceableResultService.factory);

export default RINonTraceableResult;