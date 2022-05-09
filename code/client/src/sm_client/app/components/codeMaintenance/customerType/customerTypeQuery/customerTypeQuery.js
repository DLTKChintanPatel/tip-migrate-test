// LINT_TAG 1FCA65663CBC6CB689B549DA662D0A0868DAFA7268892149B5C3E960B471FF4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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