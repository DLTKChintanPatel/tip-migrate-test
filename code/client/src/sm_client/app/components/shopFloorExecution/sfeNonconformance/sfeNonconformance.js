// LINT_TAG 309DB4C00B1C4D2D2E7EB63210240FED79487FD9DDB4C2348213CED0E4E9158A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import SfeClock from '../../common/sfeClock/sfeClock';
import ncList from './sfeNcList/sfeNcList';
import ncIdentification from './sfeNcIdentification/sfeNcIdentification';
import ncCauseCorrectiveAction from './sfeNcCauseCorrectiveAction/sfeNcCauseCorrectiveAction';
import ncClosure from './sfeNcClosure/sfeNcClosure';
import ncApprovals from './sfeNcApprovals/sfeNcApprovals';
import ncDiscrepancy from './sfeNcDiscrepancy/sfeNcDiscrepancy';
import ncTaskPlan from './sfeNcTaskPlan/sfeNcTaskPlan';
import ncDisposition from './sfeNcDisposition/sfeNcDisposition';
import ncTypeList from './sfeNcTypeList/sfeNcTypeList';
import ncActionHistory from './sfeNcActionHistory/sfeNcActionHistory';
import nonconformanceDomain from '../../nonconformance/nonconformance.domain';
// import nonconformanceService from '../../nonconformance/nonconformance.svc';
import 'angular-ui-sortable';
import template from './sfeNonconformance.html-modified.js';
// import controller from '../../nonconformance/nonconformanceState.controller';
import ncWorkflowHoldStatusPrompt from '../../common/ncWorkflowHoldStatusPrompt/ncWorkflowHoldStatusPrompt';
import linkedCaCreationPromptModule from '../../common/linkedCaCreationPrompt/linkedCaCreationPrompt';

let sfeNonconformanceComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let sfeNonconformance = angular.module('sfeNonconformance', [
    'ui.router',
    'ui.bootstrap',
    ncList.name,
    ncIdentification.name,
    ncDiscrepancy.name,
    ncCauseCorrectiveAction.name,
    ncApprovals.name,
    ncTaskPlan.name,
    ncDisposition.name,
    ncClosure.name,
    ncTypeList.name,
    ncActionHistory.name,
    linkedCaCreationPromptModule.name,
    'reassigneefindform',
    'sfeclock',
    ncWorkflowHoldStatusPrompt.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfenonconformance', {
                "abstract": true,
                "url":      '/sfenonconformance',
                "template": '<sfenonconformance></sfenonconformance>'
            });
    })
    .directive('sfenonconformance', sfeNonconformanceComponent)
    .factory('nonconformancedomain', nonconformanceDomain.factory)
    .factory('nonconformanceservice', nonconformanceService.factory);

export default sfeNonconformance;
