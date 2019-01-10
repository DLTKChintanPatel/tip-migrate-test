// LINT_TAG 90350E93F753583B71F25C0A1DDB15C5B4D1E681ECEF6CE9025A1BCCB66ACC57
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