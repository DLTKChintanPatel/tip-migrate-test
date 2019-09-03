// LINT_TAG 6DF5F3138CFE75A1ABF1D3D8E672096AE849825935AEECFADFDB3B302A9FB58D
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