// LINT_TAG 4B72BF5C7C6D6591EC6A6B25FB9E33D53C0AF3D521E4583BF9BE46898946E50
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import nonTraceableResultComponent from './nonTraceableResult.component';
import nonTraceableResultService from './nonTraceableResult.svc';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';
import LinkedNcCreationPrompt from '../../../common/linkedNcCreationPrompt/linkedNcCreationPrompt';
import riLabel from '../../receivingInspectionModals/riLabel/riLabel';

let RINonTraceableResult = angular.module('RINonTraceableResult', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    infoDrilldownForm.name,
    LinkedNcCreationPrompt.name,
    riLabel.name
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