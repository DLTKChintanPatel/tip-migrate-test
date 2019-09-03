// LINT_TAG C5C69EA27DEC435F867AF6DE7E6C8A32581280786DB3C94EDAF54C0D37F8EA7D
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