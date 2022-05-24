// LINT_TAG 267A19215AD4B1F0D61D1D9A21AAB5FE59CDBCF5B031537DA24C6B175B61DF4A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import snParamsDeviceApprComponent from './snParamsDeviceAppr.component';
import snParamsDeviceApprService from './snParamsDeviceAppr.svc';
import skillLevelFindForm from '../../../../common/skillLevelFindForm/skillLevelFindForm';


let snParamsDeviceAppr = angular.module('snParamsDeviceAppr', [
	'ui.router','ngSanitize','app.common','skilllevelfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.snparams.snparamsdeviceappr', {
                url: '/snparamsdeviceappr',
                template: '<snparamsdeviceappr></snparamsdeviceappr>',
            });
    })
.directive('snparamsdeviceappr', snParamsDeviceApprComponent)
.factory('snParamsDeviceApprService', snParamsDeviceApprService.factory);

export default snParamsDeviceAppr;