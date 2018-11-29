// LINT_TAG 9899E6AD2524576F7DDA3EB534A992233530E7D6036D4D6AAA3E9DA5D2F55353
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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