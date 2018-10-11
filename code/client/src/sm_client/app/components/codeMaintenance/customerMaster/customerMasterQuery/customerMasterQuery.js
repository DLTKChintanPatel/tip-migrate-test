// LINT_TAG 85CDEFBDAC48DA6D107026F160C6765787871CFC29BAA5B1118ECA5DE1213B98
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import customerMasterQueryComponent from './customerMasterQuery.component';
import customerMasterQueryService from './customerMasterQuery.svc';

let customerMasterQuery = angular.module('customerMasterQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.customermaster.customermasterquery', {
                url: '/customermasterquery',
                template: '<customermasterquery></customermasterquery>'
            });
    })
.directive('customermasterquery', customerMasterQueryComponent)
.factory('customerMasterQueryService', customerMasterQueryService.factory);

export default customerMasterQuery;