// LINT_TAG 98FB00BDBF5DF68D8C111C64EDCA0940FC454D0D31A822E8D3C88B444F00153A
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