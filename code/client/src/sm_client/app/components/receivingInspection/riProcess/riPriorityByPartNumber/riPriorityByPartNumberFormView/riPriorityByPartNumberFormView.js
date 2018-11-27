// LINT_TAG 9D47579D1FB9C8337964912680D3599E5C1B75FBBD9296B47AE6303C17FB7F43
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import riPriorityByPartNumberFormViewComponent from './riPriorityByPartNumberFormView.component';
import riPriorityByPartNumberFormViewService from './riPriorityByPartNumberFormView.svc';

let riPriorityByPartNumberFormView = angular.module('riPriorityByPartNumberFormView', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riprioritybypartnumber.riprioritybypartnumberformview', {
                url: '/riprioritybypartnumberformview',
                template: '<riprioritybypartnumberformview></riprioritybypartnumberformview>'
            });
    })
.directive('riprioritybypartnumberformview', riPriorityByPartNumberFormViewComponent)
.factory('riPriorityByPartNumberFormViewService', riPriorityByPartNumberFormViewService.factory);

export default riPriorityByPartNumberFormView;