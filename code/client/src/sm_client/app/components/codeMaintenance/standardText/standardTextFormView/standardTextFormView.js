// LINT_TAG 2CC5A6D5BA8221FD7BCEF95D2BAF07DBFA7D12C2E0F95E88F3D9DCA0C09BE586
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import standardTextFormViewComponent from './standardTextFormView.component';
import standardTextFormViewService from './standardTextFormView.svc';

let standardTextFormView = angular.module('standardTextFormView', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.standardtext.standardtextformview', {
                url: '/standardtextformview',
                template: '<standardtextformview></standardtextformview>'
            });
    })
.directive('standardtextformview', standardTextFormViewComponent)
.factory('standardTextFormViewService', standardTextFormViewService.factory);

export default standardTextFormView;