// LINT_TAG 8EF6F205D20EDB0C41DBA128F9E698D1D5C044A60F241CAA637BA86E66CC20FD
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