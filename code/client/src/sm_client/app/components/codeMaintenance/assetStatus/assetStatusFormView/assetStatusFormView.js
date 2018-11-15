// LINT_TAG 6691CED53EF77F9426656A98906FEF98B8E8C7A7465DEF3D8926499FEF39DA5D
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
