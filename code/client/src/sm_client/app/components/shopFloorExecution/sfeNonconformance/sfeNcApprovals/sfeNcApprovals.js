// LINT_TAG D9D296022B04A298115C9320594446784A1D36C319989FB6292F666476C49AF2
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import ReassigneeFindForm from '../../../common/reassigneeFindForm/reassigneeFindForm';
import ncApprovalsService from '../../../nonconformance/ncApprovals/ncApprovals.svc';
// merged in from .component.js
import controller from '../../../nonconformance/ncApprovals/ncApprovals.controller';
import template from '../../../nonconformance/ncApprovals/ncApprovals.html!text';

let ncApprovalsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let ncApprovals = angular.module('sfeNcApprovals', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'reassigneefindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfenonconformance.sfencapprovals', {
                "url":      '/sfencapprovals',
                "template": '<sfencapprovals></sfencapprovals>',
                "params":   {
                    "canAutoProcess": null
                },
            });
    })
    .directive('sfencapprovals', ncApprovalsComponent)
    .factory('ncApprovalsService', ncApprovalsService.factory);

export default ncApprovals;
