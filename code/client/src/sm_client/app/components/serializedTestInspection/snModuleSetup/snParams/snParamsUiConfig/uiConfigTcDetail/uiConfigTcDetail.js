// LINT_TAG C0140802F00B30656C3B8CDC3CFA04BD1883121E9791A95F17B2389B03E0603C
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import tcDetailService from '../../../../../traceableConfiguration/tcDetail/tcDetail.svc';
import template from '../../../../../traceableConfiguration/tcDetail/tcDetail.html-modified.js';
import controller from '../../../../../traceableConfiguration/tcDetail/tcDetail.controller';

let snParamsUiConfigTcDetailComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let snParamsUiConfigTcDetail = angular.module('snParamsUiConfigTcDetail', [
    'ui.router',
    'ui.bootstrap'
]).config(($stateProvider, $urlRouterProvider) => {
    $urlRouterProvider.otherwise('/');
    $stateProvider.state('app.snparams.snparamsuiconfig.tcdetail', {
        "url":      '/tcdetail',
        "template": '<tcdetail></tcdetail>'
    });
})
    .directive('snparamsuiconfigtcdetailcomponent', snParamsUiConfigTcDetailComponent)
    .factory('tcDetailService', tcDetailService.factory);

export default snParamsUiConfigTcDetail;