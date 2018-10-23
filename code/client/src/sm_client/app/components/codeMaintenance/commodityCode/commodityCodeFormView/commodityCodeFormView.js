// LINT_TAG BF8858E9C5B2B4969AEEABFC3D343BC42C380755517CB8F0492B41B31C4F0D57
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
