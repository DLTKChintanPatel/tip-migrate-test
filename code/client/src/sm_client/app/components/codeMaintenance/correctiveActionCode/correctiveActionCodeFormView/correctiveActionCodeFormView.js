// LINT_TAG E73984218C49C51AB5ADAFC286D8AB1A22EFD82C9FD2D576BB7E36B1C9D3566A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import correctiveActionCodeFormViewComponent from './correctiveActionCodeFormView.component';
import correctiveActionCodeFormViewService from './correctiveActionCodeFormView.svc';

let correctiveActionCodeFormView = angular.module('correctiveActionCodeFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.correctiveactioncode.correctiveactioncodeformview', {
                url: '/correctiveactioncodeformview',
                template: '<correctiveactioncodeformview></correctiveactioncodeformview>'
            });
    })
.directive('correctiveactioncodeformview', correctiveActionCodeFormViewComponent)
.factory('correctiveActionCodeFormViewService', correctiveActionCodeFormViewService.factory);

export default correctiveActionCodeFormView;