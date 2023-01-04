'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import deviceApprovalService from '../../../traceableConfiguration/deviceApproval/deviceApproval.svc';
import itemMasterControlForm from '../../../common/itemMasterControlForm/itemMasterControlForm';

import template from '../../../traceableConfiguration/deviceApproval/deviceApproval.html-modified.js';
import controller from '../../../traceableConfiguration/deviceApproval/deviceApproval.controller';

let deviceApprovalComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let deviceApproval = angular.module('sfedeviceapproval', [
    'ui.router','dx','ngSanitize', 'grid',
    itemMasterControlForm.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfetraceableconfiguration.sfedeviceapproval', {
                url: '/sfedeviceapproval',
                template: '<sfedeviceapproval></sfedeviceapproval>'
            });
    })
.directive('sfedeviceapproval', deviceApprovalComponent)
.factory('deviceapprovalservice', deviceApprovalService.factory);
export default deviceApproval;
