// LINT_TAG 394833A55C4DFE842D44BD5DC8661345CD47EEFB9A9B57535D29049C064A4D11
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import customerTypeFormViewComponent from './customerTypeFormView.component';
import customerTypeFormViewService from './customerTypeFormView.svc';

let customerTypeFormView = angular.module('customerTypeFormView', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.customertype.customertypeformview', {
                url: '/customertypeformview',
                template: '<customertypeformview></customertypeformview>'
            });
    })
.directive('customertypeformview', customerTypeFormViewComponent)
.factory('customerTypeFormViewService', customerTypeFormViewService.factory);

export default customerTypeFormView;