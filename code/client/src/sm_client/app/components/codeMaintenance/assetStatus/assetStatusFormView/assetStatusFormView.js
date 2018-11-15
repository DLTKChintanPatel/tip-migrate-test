// LINT_TAG 3C15C311A6B73C589381FACE1694DA22E8CDB5DEAAEDA73C6092872D945BBE55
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
            .state('app.assetstatus.assetstatusformview', {
                url: '/assetstatusformview',
                template: '<assetstatusformview></assetstatusformview>'
            });
    })
.directive('assetsatusformview', assetStatusFormViewComponent)
.factory('assetsatusformviewService', assetStatusFormViewService.factory);

export default assetStatusFormView;