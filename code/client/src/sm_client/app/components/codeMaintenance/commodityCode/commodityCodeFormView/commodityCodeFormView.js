// LINT_TAG BD1987C06B8146DBACD836215A80283B1E908F8F4770B54BECD63D377B157A1B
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
