// LINT_TAG 5062555FCB57D1B1A9123C761FBD8655343C8B19609F08E1520A00BA75091713
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import traceableResultComponent from './traceableResult.component';
import traceableResultService from './traceableResult.svc';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';
import uidForm from '../../../common/uidForm/uidForm';
import LinkedNcCreationPrompt from '../../../common/linkedNcCreationPrompt/linkedNcCreationPrompt';

let RITraceableResult = angular.module('RITraceableResult', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    infoDrilldownForm.name,
    uidForm.name,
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
                    "risn": null,
                },
            });
    })
    .directive('traceableresult', traceableResultComponent)
    .factory('traceableResultService', traceableResultService.factory);

export default RITraceableResult;