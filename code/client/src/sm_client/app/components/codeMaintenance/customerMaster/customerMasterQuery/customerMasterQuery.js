// LINT_TAG DAD2713A19FDB0DBC854037B70B8283CFAE2A4CECC4B0FE9CF5D42338F8DD92C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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