// LINT_TAG 54489121BCB0F2042C8993A293BF7D2FA6A5716B29DFEB6CF8152BF29F96152A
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
