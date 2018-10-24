// LINT_TAG 5FEE0067F7FEEAFFBB975CEB8D12E2E7F6D8B174EBFA9C4CC98AAB5A4E211EA9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import commodityCodeFormViewComponent from './commodityCodeFormView.component';
import commodityCodeFormViewService from './commodityCodeFormView.svc';

let commodityCodeFormView = angular.module('commodityCodeFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.commoditycode.commoditycodeformview', {
                url: '/commoditycodeformview',
                template: '<commoditycodeformview></commoditycodeformview>'
            });
    })
.directive('commoditycodeformview', commodityCodeFormViewComponent)
.factory('commodityCodeFormViewService', commodityCodeFormViewService.factory);

export default commodityCodeFormView;
