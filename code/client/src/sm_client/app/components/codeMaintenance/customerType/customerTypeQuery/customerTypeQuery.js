// LINT_TAG 9001E812AFD05D9A6F77ABD85CE5AA9D80B4965998441E7C2A157C9915BEE7C8
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import customerTypeQueryComponent from './customerTypeQuery.component';
import customerTypeQueryService from './customerTypeQuery.svc';

let customerTypeQuery = angular.module('customerTypeQuery', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.customertype.customertypequery', {
                url: '/customertypequery',
                template: '<customertypequery></customertypequery>'
            });
    })
.directive('customertypequery', customerTypeQueryComponent)
.factory('customerTypeQueryService', customerTypeQueryService.factory);

export default customerTypeQuery;