// LINT_TAG 213B8816178BA78D771D34DC7AE74B4DDAB7849AC13CA58E88808FA89114AA7C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import ReassigneeFindForm from '../../../common/reassigneeFindForm/reassigneeFindForm';
import ncApprovalsService from '../../../nonconformance/ncApprovals/ncApprovals.svc';
// merged in from .component.js
import controller from '../../../nonconformance/ncApprovals/ncApprovals.controller';
import template from '../../../nonconformance/ncApprovals/ncApprovals.html-modified.js';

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
