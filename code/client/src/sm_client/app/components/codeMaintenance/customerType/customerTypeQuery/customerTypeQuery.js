// LINT_TAG 3939B92C6990BBF96807B414AA3474E3CEB9D9661F03DFAA41DC8B9E93EDD92B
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