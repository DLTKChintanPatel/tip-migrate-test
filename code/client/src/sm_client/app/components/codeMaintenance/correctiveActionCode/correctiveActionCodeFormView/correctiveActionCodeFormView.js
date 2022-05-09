// LINT_TAG B74148C98FAC174FA4328B72A5E55C29AD557ED5E035459DABBF1766B3A92D3A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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