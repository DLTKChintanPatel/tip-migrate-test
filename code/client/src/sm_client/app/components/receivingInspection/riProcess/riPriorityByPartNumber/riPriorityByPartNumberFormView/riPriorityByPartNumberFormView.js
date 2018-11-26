// LINT_TAG 820D795C8432105E3467CDD07EB3288A75891ABF8E5A0D1C4292D9BB2B1022A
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