// LINT_TAG 52FBD72C7A3FBE105128B1AB3907394CBC81599AA0CF2508D6F28D345B4A98AE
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