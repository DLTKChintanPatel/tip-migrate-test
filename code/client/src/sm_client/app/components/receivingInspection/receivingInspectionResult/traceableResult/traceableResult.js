// LINT_TAG C06FFF7279FAA67BFCA339E2A9B148473B3EAC0259D215B06F79CB4B602DC669
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import traceableResultComponent from './traceableResult.component';
import traceableResultService from './traceableResult.svc';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';
import uidForm from '../../../common/uidForm/uidForm';
import LinkedNcCreationPrompt from '../../../common/linkedNcCreationPrompt/linkedNcCreationPrompt';
import riLabel from '../../receivingInspectionModals/riLabel/riLabel';

let RITraceableResult = angular.module('RITraceableResult', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    infoDrilldownForm.name,
    uidForm.name,
    LinkedNcCreationPrompt.name,
    riLabel.name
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