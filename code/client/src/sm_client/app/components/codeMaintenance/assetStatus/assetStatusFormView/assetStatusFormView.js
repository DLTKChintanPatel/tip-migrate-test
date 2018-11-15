// LINT_TAG 6FFDA0B221BC2EBA0F96F3D42C173AED698EAE40C4FA93FC44A9B9B179D7B5D6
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
