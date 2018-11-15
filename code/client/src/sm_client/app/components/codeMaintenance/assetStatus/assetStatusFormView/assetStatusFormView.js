// LINT_TAG 1E8511FD2011EBCC3E47029D2269E50FC10F898181A429D89FBA71F7C8D9D3BF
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
