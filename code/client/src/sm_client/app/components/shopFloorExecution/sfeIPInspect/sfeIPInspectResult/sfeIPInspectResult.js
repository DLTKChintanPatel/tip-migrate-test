// LINT_TAG 551FB6B5634291185791F1255F61AE2784DBA2AF99CA4671A554AE2CAF36312A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import ipInspectResultService from '../../../ipInspect/ipInspectResult/ipInspectResult.svc';
import tcDetailService from '../../../traceableConfiguration/tcDetail/tcDetail.svc';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';
import MemoTextFindForm from '../../../common/memoTextFindForm/memoTextFindForm';
import uidForm from '../../../common/uidForm/uidForm';
import spcPastResultDetailsStandalone from '../../../statisticalProcessControl/spcProcess/spcPastResults/spcPastResultsDetails/spcPastResultsDetails.standalone';

import controller from '../../../ipInspect/ipInspectResult/ipInspectResult.controller';
import template from '../../../ipInspect/ipInspectResult/ipInspectResult.html-modified.js';

let ipInspectResultComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let ipInspectResult = angular.module('sfeipinspectresult', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'infodrilldownform', MemoTextFindForm.name, spcPastResultDetailsStandalone.name, uidForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfeipinspect.sfeipinspectresult', {
                "url":      '/sfeipinspectresult',
                "template": '<sfeipinspectresult></sfeipinspectresult>'
            });
    })
    .directive('sfeipinspectresult', ipInspectResultComponent)
    .factory('ipInspectResultService', ipInspectResultService.factory)
    .factory('tcDetailService', tcDetailService.factory);

export default ipInspectResult;
