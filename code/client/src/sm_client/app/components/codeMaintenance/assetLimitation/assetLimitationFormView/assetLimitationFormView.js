// LINT_TAG 2E4ECC31FA1D9AEDD00055842A3553CD9239DBD78C7CBBF5C34B821B91271159
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetLimitationFormViewComponent from './assetLimitationFormView.component';
import assetLimitationFormViewService from './assetLimitationFormView.svc';

let assetLimitationFormView = angular.module('assetLimitationFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.assetlimitation.assetlimitationformview', {
                url: '/assetlimitationformview',
                template: '<assetlimitationformview></assetlimitationformview>'
            });
    })
.directive('assetlimitationformview', assetLimitationFormViewComponent)
.factory('assetLimitationFormViewService', assetLimitationFormViewService.factory);

export default assetLimitationFormView;
