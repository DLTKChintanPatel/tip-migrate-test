// LINT_TAG 3A8800D1AD24A4E67FD177862329F5381587A63DDF2572F62A35ADE65AF4B0C9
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