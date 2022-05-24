// LINT_TAG 238C9F652A03866D4230EFE931B21C37961EDA5DC6F60016BDA921B38B9EE0
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import riClauseFormViewComponent from './riClauseFormView.component';
import riClauseFormViewService from './riClauseFormView.svc';

let riClauseFormView = angular.module('riClauseFormView', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riclause.riclauseformview', {
                url: '/riclauseformview',
                template: '<riclauseformview></riclauseformview>'
            });
    })
.directive('riclauseformview', riClauseFormViewComponent)
.factory('riClauseFormViewService', riClauseFormViewService.factory);

export default riClauseFormView;