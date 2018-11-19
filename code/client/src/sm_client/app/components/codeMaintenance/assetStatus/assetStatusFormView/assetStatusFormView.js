// LINT_TAG 80174C9EE713CB3300542F021485B6D483FE3C965D0CBCE024F46F9A5FE1E4DE
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetStatusFormViewComponent from './assetStatusFormView.component';
import assetStatusFormViewService from './assetStatusFormView.svc';

let assetStatusFormView = angular.module('assetStatusFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.assetstatus.assetstatusformview', {
                url: '/assetstatusformview',
                template: '<assetstatusformview></assetstatusformview>'
            });
    })
.directive('assetstatusformview', assetStatusFormViewComponent)
.factory('assetStatusFormViewService', assetStatusFormViewService.factory);

export default assetStatusFormView;
