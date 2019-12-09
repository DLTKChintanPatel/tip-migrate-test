// LINT_TAG 85A760F4E247258A309B6C1D98E916412973E9BF321910FA63F7BD1190C51C5E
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
                    "risn": null,
                },
            });
    })
    .directive('nontraceableresult', nonTraceableResultComponent)
    .factory('nonTraceableResultService', nonTraceableResultService.factory);

export default RINonTraceableResult;